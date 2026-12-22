import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Lock, PartyPopper } from "lucide-react";
import { courses, getCourse } from "@/content/courses";
import type { Course } from "@/content/types";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary, getLocale, type Dictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { getCurrentUser } from "@/lib/current-user";
import { findLesson } from "@/lib/learning/course";
import { displayPoints } from "@/lib/learning/grading";
import { getCourseProgress } from "@/lib/learning/progress";
import { getAttemptInProgress, getExamQuestions, getLastExamResult } from "@/lib/learning/questions";
import { fill, fillNode, formatNumber } from "@/lib/text";
import { ExamRunner } from "@/components/learn/exam-runner";
import { StartExamButton } from "@/components/learn/start-exam-button";
import { LocalTime } from "@/components/local-time";
import { PageHero, PageLoading } from "@/components/page-blocks";
import { ButtonLink, Container, ForwardArrow } from "@/components/ui";

export function generateStaticParams() {
  return courses.map((course) => ({ course: course.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/learn/[course]/exam">): Promise<Metadata> {
  const course = getCourse((await params).course);
  if (!course) return {};
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return {
    ...pageMetadata({
      locale,
      dict,
      path: `/learn/${course.slug}/exam`,
      title: `${dict.exam.title} | ${course.title[locale]}`,
      description: `${course.title[locale]}: ${dict.exam.description}`,
    }),
    // Its content depends on the learner; the series page is the one to find in search.
    robots: { index: false, follow: true },
  };
}

/** A series' final exam: its rules, then, for the learner, start / in progress / result / retake time. */
export default function ExamPage({ params }: PageProps<"/[lang]/learn/[course]/exam">) {
  // The params are known on a page load (generateStaticParams); on a client navigation the shared shell shows first.
  return (
    <Suspense fallback={<PageLoading />}>
      <ExamPageContent params={params} />
    </Suspense>
  );
}

async function ExamPageContent({ params }: { params: PageProps<"/[lang]/learn/[course]/exam">["params"] }) {
  const course = getCourse((await params).course);
  if (!course) notFound();
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.exam;
  const coursePath = localePath(locale, `/learn/${course.slug}`);

  return (
    <>
      <PageHero
        eyebrow={course.title[locale]}
        eyebrowTone="rose"
        title={t.title}
        description={t.description}
        crumbsLabel={dict.nav.breadcrumb}
        crumbs={[
          { href: localePath(locale), label: dict.nav.home },
          { href: localePath(locale, "/learn"), label: dict.nav.learn },
          { href: coursePath, label: course.title[locale] },
          { href: `${coursePath}/exam`, label: t.title },
        ]}
      />
      <Container className="max-w-4xl space-y-10 py-16 sm:py-20">
        <ul className="list-disc space-y-1.5 rounded-3xl border border-line bg-tone-gold-soft p-5 ps-10 leading-relaxed text-ink-2 sm:p-6 sm:ps-11">
          {t.rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
        <Suspense fallback={<p className="text-muted">{dict.account.loading}</p>}>
          <ExamForVisitor course={course} locale={locale} dict={dict} />
        </Suspense>
        <Link href={coursePath} className="group inline-flex items-center gap-2 font-semibold text-primary">
          <ForwardArrow className="rotate-180 rtl:rotate-0" />
          {dict.lesson.backToCourse}
        </Link>
      </Container>
    </>
  );
}

async function ExamForVisitor({ course, locale, dict }: { course: Course; locale: Locale; dict: Dictionary }) {
  await connection();
  const t = dict.exam;
  const user = await getCurrentUser();
  const coursePath = localePath(locale, `/learn/${course.slug}`);
  const number = (value: number) => formatNumber(locale, value);
  const signIn = {
    href: `${localePath(locale, "/account")}?next=${encodeURIComponent(`${coursePath}/exam`)}`,
    label: dict.course.signIn,
  };

  if (!user) {
    return (
      <div className="flex flex-col gap-4 rounded-3xl border border-line bg-surface-2 p-5 sm:flex-row sm:items-center sm:p-6">
        <p className="flex-1 leading-relaxed text-ink-2">{t.signIn}</p>
        <ButtonLink href={signIn.href}>{signIn.label}</ButtonLink>
      </div>
    );
  }

  const now = new Date();
  const progress = await getCourseProgress(user.id, course, now);
  const { exam } = progress;

  if (exam.state === "locked") {
    return (
      <div className="flex gap-4 rounded-3xl border border-line bg-surface-2 p-5 sm:p-6">
        <Lock aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-muted" />
        <p className="leading-relaxed text-ink-2">
          {fill(t.locked, { done: number(progress.doneCount), total: number(course.lessons.length) })}
        </p>
      </div>
    );
  }

  if (exam.state === "inProgress") {
    const attempt = await getAttemptInProgress(user.id, exam.attemptId);
    if (attempt) {
      const questions = await getExamQuestions(attempt.items);
      return (
        <ExamRunner
          key={attempt.id}
          attemptId={attempt.id}
          remainingMs={attempt.deadline.getTime() - now.getTime()}
          questions={questions}
          initialChosen={attempt.chosen}
          locale={locale}
          text={t}
          signIn={signIn}
        />
      );
    }
  }

  const last = await getLastExamResult(user.id, course.slug);
  const startButton = <StartExamButton series={course.slug} text={{ start: t.start, starting: t.starting, error: dict.account.error }} />;

  return (
    <div className="space-y-6">
      {last && (
        <section aria-labelledby="exam-result-title" className="space-y-4 rounded-3xl border border-line bg-surface p-5 shadow-panel sm:p-6">
          <h2 id="exam-result-title" className="font-display text-xl font-semibold text-ink">
            {t.resultTitle}
          </h2>
          <p className="leading-relaxed text-ink">
            {fill(t.resultScore, { n: number(last.correct), total: number(last.total) })}
          </p>
          <p className="font-semibold text-ink">{fill(t.seriesTotal, { points: number(displayPoints(progress.total)) })}</p>
          {last.reviewLessons.length > 0 && (
            <div className="space-y-2">
              <p className="text-ink-2">{t.review}</p>
              <ul className="space-y-1.5">
                {last.reviewLessons.map((lessonNumber) => {
                  const lesson = findLesson(course, lessonNumber);
                  return lesson ? (
                    <li key={lessonNumber}>
                      <Link href={`${coursePath}/${lessonNumber}`} className="text-primary underline-offset-4 hover:underline">
                        {fill(dict.course.lessonNumber, { n: number(lessonNumber) })}: {lesson.title[locale]}
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          )}
        </section>
      )}

      {exam.state === "passed" && (
        <div className="flex flex-col gap-4 rounded-3xl border border-line bg-success-soft p-5 sm:flex-row sm:items-center sm:p-6">
          <PartyPopper aria-hidden="true" className="size-8 shrink-0 text-primary" />
          <p className="flex-1 font-semibold leading-relaxed text-ink">{t.passed}</p>
          {progress.completionId && (
            <ButtonLink href={localePath(locale, `/congrats/${progress.completionId}`)} arrow>
              {t.toCongrats}
            </ButtonLink>
          )}
        </div>
      )}

      {exam.state === "waiting" && (
        <p className="rounded-3xl border border-line bg-surface-2 p-5 leading-relaxed text-ink-2 sm:p-6">
          {fillNode(t.waiting, "date", <LocalTime iso={exam.retakeAt.toISOString()} locale={locale} />)}
        </p>
      )}

      {exam.state === "open" && startButton}
    </div>
  );
}
