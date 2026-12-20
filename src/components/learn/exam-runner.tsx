"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { saveExamAnswer, submitExam } from "@/lib/learning/actions";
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

/**
 * An exam in progress: the questions, each answer saved on the server as it is picked, a countdown to the deadline,
 * and sending (by the learner, or on its own when the time is up). The server keeps the real deadline; the countdown
 * starts from the time left as the server measured it when it sent the page and runs on performance.now(), never on
 * the device's clock, which may be set wrong.
 */
export function ExamRunner({
  attemptId,
  remainingMs,
  questions,
  initialChosen,
  locale,
  text,
}: {
  attemptId: number;
  /** Milliseconds left when the server rendered the page. */
  remainingMs: number;
  questions: ExamQuestion[];
  initialChosen: Record<number, number>;
  locale: Locale;
  text: Dictionary["exam"];
}) {
  const [chosen, setChosen] = useState(initialChosen);
  const [saveFailed, setSaveFailed] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const [left, setLeft] = useState<number | null>(null);
  const sent = useRef(false);

  const send = useCallback(async () => {
    if (sent.current) return;
    sent.current = true;
    setSending(true);
    setSendFailed(false);
    // The server grades it and refreshes the page into the result. If the request fails (no connection), unlock the
    // page so the learner can send again; the server still accepts it until its deadline.
    const result = await submitExam(attemptId).catch(() => null);
    if (!result?.ok) {
      sent.current = false;
      setSending(false);
      setSendFailed(true);
    }
  }, [attemptId]);

  // The countdown; at zero the exam is sent (and retried each second while sending fails).
  useEffect(() => {
    const start = performance.now();
    const tick = () => {
      const remaining = remainingMs - (performance.now() - start);
      setLeft(remaining);
      if (remaining <= 0) void send();
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [remainingMs, send]);

  async function pick(questionId: number, choice: number) {
    setChosen((current) => ({ ...current, [questionId]: choice }));
    const result = await saveExamAnswer(attemptId, questionId, choice);
    setSaveFailed(!result.ok);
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

      {sendFailed && (
        <p role="alert" className="rounded-2xl bg-danger-soft px-4 py-3 text-sm text-danger-ink">
          {text.sendFailed}
        </p>
      )}
      {saveFailed && (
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
            <button type="button" onClick={() => void send()} disabled={sending} className={buttonClasses()}>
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
