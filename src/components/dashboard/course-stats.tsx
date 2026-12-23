import type { Course } from "@/content/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { RECENT_DAYS, type CourseStats } from "@/lib/learning/stats";
import { findLesson } from "@/lib/learning/course";
import { fill, formatNumber } from "@/lib/text";
import { ProgressBar } from "@/components/learn/progress-bar";
import { HardQuestions } from "./hard-questions";
import { StatTiles } from "./stat-tiles";

/** One series on the dashboard: its totals, how many learners reached each lesson, and its hardest questions. */
export function CourseStatsPanel({
  course,
  stats,
  locale,
  dict,
}: {
  course: Course;
  stats: CourseStats;
  locale: Locale;
  dict: Dictionary;
}) {
  const t = dict.dashboard;
  const number = (value: number) => formatNumber(locale, value);
  const worst = stats.lessons.reduce<(typeof stats.lessons)[number] | null>(
    (most, lesson) => ((lesson.stoppedAfter ?? 0) > (most?.stoppedAfter ?? 0) ? lesson : most),
    null,
  );

  return (
    <section aria-labelledby={`${course.slug}-title`} className="space-y-10">
      <div className="space-y-5">
        <h2 id={`${course.slug}-title`} className="font-display text-2xl font-semibold text-ink sm:text-3xl">
          {course.title[locale]}
        </h2>
        <StatTiles
          stats={[
            { label: t.started, value: number(stats.started) },
            { label: t.finishedLessons, value: number(stats.finishedLessons) },
            { label: t.tookExam, value: number(stats.tookExam) },
            { label: t.passedSeries, value: number(stats.passed) },
          ]}
        />
      </div>

      <section aria-labelledby={`${course.slug}-lessons`} className="space-y-4">
        <div className="space-y-1">
          <h3 id={`${course.slug}-lessons`} className="font-display text-lg font-semibold text-ink">
            {t.lessons}
          </h3>
          <p className="text-sm text-muted">
            {stats.lessons.length === 0
              ? t.noLessons
              : stats.started === 0
                ? t.noAnswers
                : fill(t.lessonsNote, { days: number(RECENT_DAYS) })}
          </p>
        </div>
        {worst && (
          <p className="rounded-2xl bg-tone-gold-soft px-4 py-3 text-ink">
            {fill(t.mostStopped, { lesson: number(worst.number), n: number(worst.stoppedAfter ?? 0) })}
          </p>
        )}
        {stats.lessons.length > 0 && stats.started > 0 && (
          <ol className="divide-y divide-line rounded-3xl border border-line bg-surface px-5 shadow-panel sm:px-6">
            {stats.lessons.map((lesson) => (
              <li key={lesson.number} className="space-y-2 py-4">
                <p className="text-sm font-semibold text-ink">
                  {number(lesson.number)}. {findLesson(course, lesson.number)?.title[locale]}
                </p>
                <ProgressBar
                  value={lesson.answered}
                  max={stats.started}
                  label={[
                    fill(t.answered, { n: number(lesson.answered) }),
                    lesson.averageCorrect !== null && fill(t.average, { n: number(lesson.averageCorrect) }),
                    lesson.stoppedAfter !== null && fill(t.stoppedAfter, { n: number(lesson.stoppedAfter) }),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                />
              </li>
            ))}
          </ol>
        )}
      </section>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
        <HardQuestions id={`${course.slug}-hard-lessons`} title={t.hardLessons} questions={stats.hardLessonQuestions} course={course} locale={locale} dict={dict} />
        <HardQuestions id={`${course.slug}-hard-exam`} title={t.hardExam} questions={stats.hardExamQuestions} course={course} locale={locale} dict={dict} />
      </div>
    </section>
  );
}
