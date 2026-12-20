import Link from "next/link";
import { CheckCircle2, Clock, Lock, PlayCircle } from "lucide-react";
import type { Course } from "@/content/types";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { LessonStatus } from "@/lib/learning/progress";
import { fill, fillNode, formatNumber } from "@/lib/text";
import { LocalTime } from "@/components/local-time";
import { cn } from "@/lib/cn";

const stateIcon = {
  done: CheckCircle2,
  open: PlayCircle,
  locked: Lock,
  soon: Clock,
};

/**
 * A course's lessons in order. With `statuses` (read for the visitor), each lesson shows where it stands and the
 * lessons the visitor may open are links; without them (the page's static shell, before the visitor is read) only the
 * titles show.
 */
export function LessonList({
  course,
  statuses,
  locale,
  text,
}: {
  course: Course;
  statuses: LessonStatus[] | null;
  locale: Locale;
  text: Dictionary["course"];
}) {
  const byNumber = new Map(statuses?.map((status) => [status.number, status]));

  return (
    <ol className="space-y-3">
      {course.lessons.map((lesson) => {
        const status = byNumber.get(lesson.number);
        const Icon = status ? stateIcon[status.state] : null;
        const linked = status && (status.state === "done" || status.state === "open");
        const label =
          status?.state === "done"
            ? fill(text.state.done, { n: formatNumber(locale, status.correct ?? 0) })
            : status?.state === "soon"
              ? status.publishAt
                ? fillNode(text.state.soonOn, "date", <LocalTime iso={status.publishAt} locale={locale} />)
                : text.state.soon
              : status
                ? text.state[status.state]
                : null;

        const body = (
          <>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-2 font-semibold text-ink-2">
              {formatNumber(locale, lesson.number)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-ink">{lesson.title[locale]}</span>
              {label && (
                <span
                  className={cn(
                    "mt-1 inline-flex items-center gap-1.5 text-sm",
                    status?.state === "done" ? "text-primary" : "text-muted",
                  )}
                >
                  {Icon && <Icon aria-hidden="true" className="size-4 shrink-0" />}
                  {label}
                </span>
              )}
            </span>
          </>
        );

        return (
          <li key={lesson.number}>
            {linked ? (
              <Link
                href={localePath(locale, `/learn/${course.slug}/${lesson.number}`)}
                className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-primary"
              >
                {body}
              </Link>
            ) : (
              <div className={cn("flex items-center gap-4 rounded-2xl border border-line bg-surface p-4", status && "opacity-75")}>
                {body}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
