"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { readExamState, saveExamAnswers, submitExam } from "@/lib/learning/actions";
import type { ExamQuestion } from "@/lib/learning/questions";
import { fill } from "@/lib/text";
import { buttonClasses } from "@/components/ui";
import { cn } from "@/lib/cn";

/** mm:ss, in the page's digits. */
function clock(locale: Locale, ms: number): string {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  const two = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 });
  return `${two.format(Math.floor(seconds / 60))}:${two.format(seconds % 60)}`;
}

/** Wait between tries to save answers or to ask for the time left. */
const RETRY_MS = 5_000;
const SEND_RETRY_MS = 2_000;
const SEND_RETRY_MAX_MS = 15_000;
const CLOCK_CHANGE_MS = 2_000;

/**
 * When each countdown ends on this device's clock, by attempt and the time left the server sent with it. Kept outside
 * the component because Next shows an old page again on browser Back, hours later if need be, with the time left it had
 * then: the same page data must give the same end, not a fresh start.
 */
const countdownEnds = new Map<string, number>();

/**
 * An exam in progress: the questions, each answer saved on the server as it is picked, a countdown to the deadline,
 * and sending (by the learner, or on its own when the time is up). The server keeps the real deadline and refuses an
 * automatic send before it. The countdown measures from the time left as the server sent it, so a device clock set
 * wrong doesn't matter, and asks the server again whenever the page is shown again (Back, another tab, a phone
 * unlocked). An answer that didn't reach the server is kept, retried, and sent along with the exam. Such an answer
 * exists only in this page, so router.refresh() is called only right after the server has answered: without a
 * connection a refresh becomes a full page load, which would lose it.
 */
export function ExamRunner({
  attemptId,
  remainingMs,
  questions,
  initialChosen,
  locale,
  text,
  signIn,
}: {
  attemptId: number;
  /** Milliseconds left when the server rendered the page. */
  remainingMs: number;
  questions: ExamQuestion[];
  initialChosen: Record<number, number>;
  locale: Locale;
  text: Dictionary["exam"];
  signIn: { href: string; label: string };
}) {
  const router = useRouter();
  // What the learner picked on this page, over what the server has saved.
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [savedChoices, setSavedChoices] = useState(initialChosen);
  const chosen = { ...savedChoices, ...picked };
  const [saveFailed, setSaveFailed] = useState(false);
  const [signedOut, setSignedOut] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const [left, setLeft] = useState<number | null>(null);
  /** When the time is up, on this device's clock; set when the countdown starts. */
  const end = useRef(Infinity);
  const sent = useRef(false);
  /** Picks the server hasn't confirmed yet. */
  const unsaved = useRef<Record<number, number>>({});
  const saving = useRef(false);
  /** The session ended: retrying is pointless until the learner signs in again. */
  const stopped = useRef(false);
  /** The page was shown again or the clock changed: the time left must be asked for again. */
  const stale = useRef(false);
  /** The countdown has run before: Next kept this page while the learner was elsewhere, and shows it again. */
  const started = useRef(false);
  const checking = useRef(false);
  const nextCheck = useRef(0);
  const nextSave = useRef(0);
  const nextSend = useRef(0);
  const sendDelay = useRef(SEND_RETRY_MS);

  const stop = useCallback(() => {
    stopped.current = true;
    setSaveFailed(false);
    setSendFailed(false);
    setSignedOut(true);
  }, []);

  /** Saves every unconfirmed pick, one request at a time so an older pick never lands over a newer one. */
  const save = useCallback(async () => {
    if (saving.current || sent.current) return;
    saving.current = true;
    try {
      while (Object.keys(unsaved.current).length > 0) {
        const batch = { ...unsaved.current };
        const result = await saveExamAnswers(attemptId, batch).catch(() => null);
        if (result && !result.ok) {
          if (result.error === "signedOut") return stop();
          // The attempt is closed (its time ran out, or it was sent from another tab): show how it ended.
          unsaved.current = {};
          router.refresh();
        } else if (!result) {
          nextSave.current = Date.now() + RETRY_MS;
          return setSaveFailed(true);
        }
        for (const [id, choice] of Object.entries(batch)) {
          if (unsaved.current[Number(id)] === choice) delete unsaved.current[Number(id)];
        }
      }
      stopped.current = false;
      setSaveFailed(false);
      setSignedOut(false);
    } finally {
      saving.current = false;
    }
  }, [attemptId, router, stop]);

  /** Saves what is waiting, then takes the time left and the saved answers from the server. */
  const check = useCallback(async () => {
    if (checking.current || sent.current) return;
    checking.current = true;
    try {
      await save();
      // Cleared before asking, and counted from then: the device may sleep before the answer arrives, and being shown
      // again meanwhile must ask once more. A countdown a moment early is safe, the server refuses an early send.
      stale.current = false;
      const askedAt = Date.now();
      const state = await readExamState(attemptId).catch(() => null);
      if (!state) {
        stale.current = true;
        nextCheck.current = Date.now() + RETRY_MS;
        return;
      }
      if (state.ok) {
        end.current = askedAt + state.remainingMs;
        setLeft(end.current - Date.now());
        setSavedChoices(state.chosen);
        setSignedOut(false);
        setSendFailed(false);
      } else if (state.error === "signedOut") stop();
      // The attempt is closed: show how it ended.
      else router.refresh();
    } finally {
      checking.current = false;
    }
  }, [attemptId, router, save, stop]);

  const send = useCallback(
    async (timeUp: boolean) => {
      if (sent.current) return;
      sent.current = true;
      setSending(true);
      // The server adds the picks it doesn't have yet, grades, and refreshes the page into the result. If the request
      // fails (no connection), unlock the page so the learner can send again.
      const result = await submitExam(attemptId, unsaved.current, timeUp).catch(() => null);
      if (result?.ok) return;
      sent.current = false;
      setSending(false);
      if (result?.error === "signedOut") return stop();
      // This device's clock jumped ahead: go on with the time left the server gives.
      if (result?.error === "notYet") {
        end.current = Date.now() + result.remainingMs;
        setSendFailed(false);
        return setLeft(result.remainingMs);
      }
      nextSend.current = Date.now() + sendDelay.current;
      sendDelay.current = Math.min(sendDelay.current * 2, SEND_RETRY_MAX_MS);
      setSendFailed(true);
    },
    [attemptId, stop],
  );

  // The countdown; at zero the exam is sent. Also retries what didn't get through.
  useEffect(() => {
    const key = `${attemptId}:${remainingMs}`;
    const showAgain = () => {
      stopped.current = false;
      stale.current = true;
      nextCheck.current = 0;
      nextSave.current = 0;
      nextSend.current = 0;
    };
    const known = countdownEnds.get(key);
    end.current = known ?? Date.now() + remainingMs;
    if (known === undefined) countdownEnds.set(key, end.current);
    if (known !== undefined || started.current) showAgain();
    started.current = true;

    let drift = Date.now() - performance.now();
    const tick = () => {
      const now = Date.now();
      // The device's clock was changed, or the device slept: ask the server for the time left.
      const nowDrift = now - performance.now();
      if (Math.abs(nowDrift - drift) > CLOCK_CHANGE_MS) {
        drift = nowDrift;
        showAgain();
      }
      setLeft(end.current - now);
      if (stopped.current) return;
      if (end.current <= now) {
        if (now >= nextSend.current) void send(true);
      } else if (stale.current && now >= nextCheck.current) void check();
      else if (now >= nextSave.current) void save();
    };
    const onVisible = () => {
      if (document.visibilityState !== "visible") return;
      showAgain();
      tick();
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [attemptId, remainingMs, check, save, send]);

  function pick(questionId: number, choice: number) {
    setPicked((current) => ({ ...current, [questionId]: choice }));
    unsaved.current[questionId] = choice;
    void save();
  }

  const number = (value: number) => new Intl.NumberFormat(locale).format(value);
  const answered = questions.filter((question) => chosen[question.id] !== undefined).length;

  return (
    <div className="space-y-6">
      <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-panel backdrop-blur lg:top-[4.5rem]">
        <p className="text-sm text-ink-2">
          {text.timeLeft}:{" "}
          <span
            className={cn("font-display text-lg font-semibold tabular-nums text-ink", left !== null && left < 300_000 && "text-danger-ink")}
            role="timer"
          >
            {left === null ? "—" : clock(locale, left)}
          </span>
        </p>
        <p className="text-sm text-ink-2">{fill(text.answered, { n: number(answered), total: number(questions.length) })}</p>
      </div>

      {signedOut && (
        <p role="alert" className="rounded-2xl bg-danger-soft px-4 py-3 text-sm text-danger-ink">
          {text.signedOut}{" "}
          <Link href={signIn.href} className="font-semibold underline underline-offset-4">
            {signIn.label}
          </Link>
        </p>
      )}
      {sendFailed && (
        <p role="alert" className="rounded-2xl bg-danger-soft px-4 py-3 text-sm text-danger-ink">
          {text.sendFailed}
        </p>
      )}
      {saveFailed && !sendFailed && (
        <p role="alert" className="rounded-2xl bg-danger-soft px-4 py-3 text-sm text-danger-ink">
          {text.saveFailed}
        </p>
      )}

      <ol className="space-y-5">
        {questions.map((question, index) => (
          <li key={question.id}>
            <fieldset className="rounded-3xl border border-line bg-surface p-5 shadow-panel sm:p-6">
              <legend className="sr-only">{index + 1}</legend>
              <p lang="ar" dir="rtl" className="font-display text-lg leading-relaxed font-semibold text-ink">
                <span className="text-muted">{new Intl.NumberFormat("ar").format(index + 1)}. </span>
                {question.text}
              </p>
              <div className="mt-4 space-y-2.5" lang="ar" dir="rtl">
                {question.options.map((option, optionIndex) => (
                  <label
                    key={optionIndex}
                    className={cn(
                      "flex min-h-12 cursor-pointer items-start gap-3 rounded-2xl border border-line px-4 py-3 leading-relaxed text-ink-2 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary",
                      chosen[question.id] === optionIndex && "border-primary bg-surface-2 text-ink",
                    )}
                  >
                    <input
                      type="radio"
                      name={`exam-${question.id}`}
                      checked={chosen[question.id] === optionIndex}
                      disabled={sending}
                      onChange={() => void pick(question.id, optionIndex)}
                      className="mt-1.5 size-4 shrink-0 accent-primary"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      {confirming ? (
        <div className="space-y-4 rounded-3xl border border-line bg-surface-2 p-5 sm:p-6" role="alertdialog" aria-labelledby="confirm-send">
          <p id="confirm-send" className="leading-relaxed text-ink">
            {text.confirmSubmit}
            {answered < questions.length && ` ${fill(text.unanswered, { n: number(questions.length - answered) })}`}
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => void send(false)} disabled={sending} className={buttonClasses()}>
              {sending ? text.submitting : text.confirm}
            </button>
            <button type="button" onClick={() => setConfirming(false)} disabled={sending} className={buttonClasses({ variant: "ghost" })}>
              {text.cancel}
            </button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setConfirming(true)} disabled={sending} className={buttonClasses({ size: "lg" })}>
          {sending ? text.submitting : text.submit}
        </button>
      )}
    </div>
  );
}
