import Link from "next/link";
import type { Course } from "@/content/types";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { MIN_ANSWERS, type HardQuestion } from "@/lib/learning/stats";
import { fill, formatNumber } from "@/lib/text";

/** The questions learners get wrong most, each with its lesson, how many missed it and the wrong answer they picked. */
export function HardQuestions({
  id,
  title,
  questions,
  course,
  locale,
  dict,
}: {
  id: string;
  title: string;
  questions: HardQuestion[];
  course: Course;
  locale: Locale;
  dict: Dictionary;
}) {
  const t = dict.dashboard;
  const number = (value: number) => formatNumber(locale, value);
  const percent = new Intl.NumberFormat(locale, { style: "percent" });

  return (
    <section aria-labelledby={id} className="space-y-4">
      <div className="space-y-1">
        <h3 id={id} className="font-display text-lg font-semibold text-ink">
          {title}
        </h3>
        <p className="text-sm text-muted">
          {questions.length > 0 ? fill(t.hardNote, { n: number(MIN_ANSWERS) }) : t.noHard}
        </p>
      </div>
      {questions.length > 0 && (
        <ol className="space-y-3">
          {questions.map((question) => (
            <li key={question.id} className="space-y-2 rounded-3xl border border-line bg-surface p-5 shadow-panel">
              {/* The questions are in Arabic on both language versions of the site. */}
              <p lang="ar" dir="rtl" className="leading-relaxed font-semibold text-ink">
                {question.text}
              </p>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <span className="font-semibold text-danger-ink">
                  {fill(t.wrong, { share: percent.format(question.wrongShare), n: number(question.answers) })}
                </span>
                <Link
                  href={localePath(locale, `/learn/${course.slug}/${question.lesson}`)}
                  className="relative text-primary underline-offset-4 before:absolute before:-inset-x-2 before:-inset-y-3 hover:underline"
                >
                  {fill(dict.course.lessonNumber, { n: number(question.lesson) })}
                </Link>
              </p>
              {question.commonMistake && (
                <p className="text-sm leading-relaxed text-ink-2">
                  <span className="text-muted">{t.commonMistake}</span>{" "}
                  <span lang="ar" dir="rtl">
                    {question.commonMistake}
                  </span>
                </p>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
