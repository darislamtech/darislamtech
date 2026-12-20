import Link from "next/link";
import type { Course } from "@/content/types";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  EXAM_QUESTIONS,
  EXAM_WEIGHT,
  LESSONS_WEIGHT,
  PASS_MARK,
  displayPoints,
} from "@/lib/learning/grading";
import type { CourseProgress } from "@/lib/learning/progress";
import { fill, fillNode, formatNumber } from "@/lib/text";
import { LocalTime } from "@/components/local-time";
import { ButtonLink } from "@/components/ui";
import { ProgressBar } from "./progress-bar";

/**
 * One series on the account page: how many lessons are done, the points so far against the pass mark, where the exam
 * stands, and a button to carry on (the next lesson, or the exam).
 */
export function CourseProgressCard({
  course,
  progress,
  locale,
  text,
}: {
  course: Course;
  progress: CourseProgress;
  locale: Locale;
  text: Dictionary["progress"];
}) {
  const coursePath = localePath(locale, `/learn/${course.slug}`);
  const number = (value: number) => formatNumber(locale, value);
  const points = (value: number, max: number) =>
    fill(text.outOf, { points: number(displayPoints(value)), max: number(max) });
  const { exam } = progress;

  const examLine =
    exam.state === "waiting"
      ? fillNode(text.exam.waiting, "date", <LocalTime iso={exam.retakeAt.toISOString()} locale={locale} />)
      : text.exam[exam.state];

  const next =
    exam.state === "open" || exam.state === "inProgress" || exam.state === "waiting"
      ? { href: `${coursePath}/exam`, label: text.toExam }
      : progress.nextLesson !== null
        ? {
            href: `${coursePath}/${progress.nextLesson}`,
            label: progress.doneCount === 0 ? text.start : text.continue,
          }
        : null;

  return (
    <article className="space-y-5 rounded-3xl border border-line bg-surface p-5 shadow-panel sm:p-6">
      <div className="space-y-3">
        <h3 className="font-display text-lg font-semibold text-ink">
          <Link href={coursePath} className="hover:text-primary">
            {course.title[locale]}
          </Link>
        </h3>
        <ProgressBar
          value={progress.doneCount}
          max={course.lessons.length}
          label={fill(text.lessons, { done: number(progress.doneCount), total: number(course.lessons.length) })}
        />
      </div>

      <dl className="grid gap-3 text-sm sm:grid-cols-3">
        <div className="rounded-2xl bg-surface-2 p-3">
          <dt className="text-muted">{text.lessonsPoints}</dt>
          <dd className="mt-1 font-semibold text-ink">{points(progress.lessonsPoints, LESSONS_WEIGHT)}</dd>
        </div>
        <div className="rounded-2xl bg-surface-2 p-3">
          <dt className="text-muted">{text.examPoints}</dt>
          <dd className="mt-1 font-semibold text-ink">{points(progress.examPoints, EXAM_WEIGHT)}</dd>
        </div>
        <div className="rounded-2xl bg-surface-2 p-3">
          <dt className="text-muted">{text.total}</dt>
          <dd className="mt-1 font-semibold text-ink">{points(progress.total, 100)}</dd>
          <dd className="text-xs text-muted">{fill(text.passMark, { mark: number(PASS_MARK) })}</dd>
        </div>
      </dl>

      <div className="space-y-1 text-sm">
        <p>
          <span className="font-semibold text-ink">{text.examLabel}: </span>
          <span className="text-ink-2">{examLine}</span>
        </p>
        {exam.attempts > 0 && (
          <p className="text-muted">
            {fill(text.attempts, { n: number(exam.attempts) })}
            {exam.bestCorrect !== null &&
              ` · ${fill(text.best, { n: number(exam.bestCorrect), total: number(EXAM_QUESTIONS) })}`}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        {next && (
          <ButtonLink href={next.href} arrow>
            {next.label}
          </ButtonLink>
        )}
        {progress.completionId && (
          <ButtonLink href={localePath(locale, `/congrats/${progress.completionId}`)} variant="secondary">
            {text.congrats}
          </ButtonLink>
        )}
      </div>
    </article>
  );
}
