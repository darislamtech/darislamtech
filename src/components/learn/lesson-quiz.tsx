"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { submitLessonAnswers } from "@/lib/learning/actions";
import type { ShownQuestion } from "@/lib/learning/questions";
import { fill } from "@/lib/text";
import { buttonClasses } from "@/components/ui";
import { cn } from "@/lib/cn";

/**
 * A lesson's three questions, answered once. The server grades them; on success it refreshes the page, which then
 * shows which answers were right and opens the next lesson.
 */
export function LessonQuiz({
  series,
  lesson,
  questions,
  text,
}: {
  series: string;
  lesson: number;
  questions: ShownQuestion[];
  text: Dictionary["lesson"] & { error: string };
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [state, setState] = useState<"idle" | "pending" | "incomplete" | "error">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (answers.some((answer) => answer === null)) {
      setState("incomplete");
      return;
    }
    setState("pending");
    const result = await submitLessonAnswers(series, lesson, answers).catch(() => ({ ok: false, error: "failed" }) as const);
    // On success the page refreshes into the results; keep the button busy until then.
    if (!result.ok) setState("error");
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      {questions.map((question, index) => (
        <fieldset key={question.id} className="rounded-3xl border border-line bg-surface p-5 shadow-panel sm:p-6">
          <legend className="sr-only">{fill(text.questionLabel, { n: index + 1 })}</legend>
          {/* The questions are in Arabic on both language versions of the site. */}
          <p lang="ar" dir="rtl" className="font-display text-lg leading-relaxed font-semibold text-ink">
            {question.text}
          </p>
          <div className="mt-4 space-y-2.5" lang="ar" dir="rtl">
            {question.options.map((option, optionIndex) => (
              <label
                key={optionIndex}
                className={cn(
                  "flex min-h-12 cursor-pointer items-start gap-3 rounded-2xl border border-line px-4 py-3 leading-relaxed text-ink-2 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary",
                  answers[index] === optionIndex && "border-primary bg-surface-2 text-ink",
                )}
              >
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  checked={answers[index] === optionIndex}
                  onChange={() => {
                    setAnswers((current) => current.map((value, i) => (i === index ? optionIndex : value)));
                    if (state === "incomplete") setState("idle");
                  }}
                  className="mt-1.5 size-4 shrink-0 accent-primary"
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <p className="text-sm leading-relaxed text-muted">{text.questionsNote}</p>
      {(state === "incomplete" || state === "error") && (
        <p role="alert" className="rounded-2xl bg-danger-soft px-4 py-3 text-sm text-danger-ink">
          {state === "incomplete" ? text.answerAll : text.error}
        </p>
      )}
      <button type="submit" disabled={state === "pending"} className={buttonClasses({ size: "lg" })}>
        {state === "pending" ? text.submitting : text.submit}
      </button>
    </form>
  );
}
