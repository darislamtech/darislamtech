import { Clock } from "lucide-react";
import type { Course } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { fill, formatNumber } from "@/lib/text";

/** How long a series takes: its lessons and about how many hours of video, on the Learn map and the series' page. */
export function StudyTime({
  course,
  locale,
  text,
  className,
}: {
  course: Course;
  locale: Locale;
  text: string;
  className?: string;
}) {
  const hours = new Intl.NumberFormat(locale, { style: "unit", unit: "hour", unitDisplay: "long" }).format(
    Math.round(course.videoMinutes / 60),
  );
  return (
    <p className={cn("flex items-start gap-2 font-semibold text-ink-2", className)}>
      <Clock aria-hidden="true" className="h-[1lh] w-4 shrink-0 text-primary" />
      {fill(text, { lessons: formatNumber(locale, course.lessons.length), hours })}
    </p>
  );
}
