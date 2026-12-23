import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { CheckCircle2, Clock, Lock, XCircle } from "lucide-react";
import { courses, getCourse } from "@/content/courses";
import type { Course, CourseLesson } from "@/content/types";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary, getLocale, type Dictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { getCurrentUser } from "@/lib/current-user";
import { findLesson, parseLessonNumber } from "@/lib/learning/course";
import { getCourseProgress } from "@/lib/learning/progress";
import { getLessonQuestions, getLessonResult } from "@/lib/learning/questions";
import { fill, fillNode, formatNumber } from "@/lib/text";
import { LessonQuiz } from "@/components/learn/lesson-quiz";
import { LocalTime } from "@/components/local-time";
import { PageHero, PageLoading } from "@/components/page-blocks";
import { YouTubeEmbed } from "@/components/video/youtube-embed";
import { ButtonLink, Container, ForwardArrow } from "@/components/ui";

export function generateStaticParams() {
  return courses.flatMap((course) =>
    course.lessons.map((lesson) => ({ course: course.slug, lesson: String(lesson.number) })),
  );
}

function resolve(params: { course: string; lesson: string }) {
  const course = getCourse(params.course);
  const number = parseLessonNumber(params.lesson);
  const lesson = course && number !== null ? findLesson(course, number) : undefined;
  return course && lesson ? { course, lesson } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/learn/[course]/[lesson]">): Promise<Metadata> {
  const found = resolve(await params);
  if (!found) return {};
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const { course, lesson } = found;
  return pageMetadata({
    locale,
    dict,
    path: `/learn/${course.slug}/${lesson.number}`,
    // The lesson's name alone: search results cut a title at about 60 characters. The series is in the description.
    title: lesson.title[locale],
    description: [
      fill(dict.lesson.description, {
        course: course.title[locale],
        n: formatNumber(locale, lesson.number),
        title: lesson.title[locale],
      }),
      // Only for a lesson that has its video, out or scheduled.
      lesson.youtubeId && dict.lesson.descriptionVideo,
    ]
      .filter(Boolean)
      .join(" "),
  });
}

/**
 * A lesson: its video, then its three questions (answered once, graded on the server), then the way to the next
 * lesson. Whether the visitor may watch it and answer streams in once the visitor is read.
 */
export default function LessonPage({ params }: PageProps<"/[lang]/learn/[course]/[lesson]">) {
  // The params are known on a page load (generateStaticParams); on a client navigation the shared shell shows first.
  return (
    <Suspense fallback={<PageLoading />}>
      <LessonPageContent params={params} />
    </Suspense>
  );
}

async function LessonPageContent({ params }: { params: PageProps<"/[lang]/learn/[course]/[lesson]">["params"] }) {
  const found = resolve(await params);
  if (!found) notFound();
  const { course, lesson } = found;
  const locale = await getLocale();
  const dict = await getDictionary();
  const coursePath = localePath(locale, `/learn/${course.slug}`);

  return (
    <>
      <PageHero
        eyebrow={`${course.title[locale]} · ${fill(dict.course.lessonNumber, { n: formatNumber(locale, lesson.number) })}`}
        eyebrowTone="mint"
        title={lesson.title[locale]}
        description={course.description[locale]}
        crumbsLabel={dict.nav.breadcrumb}
        crumbs={[
          { href: localePath(locale), label: dict.nav.home },
          { href: localePath(locale, "/learn"), label: dict.nav.learn },
          { href: coursePath, label: course.title[locale] },
          {
            href: `${coursePath}/${lesson.number}`,
            label: fill(dict.course.lessonNumber, { n: formatNumber(locale, lesson.number) }),
          },
        ]}
      />
      <Container className="max-w-4xl space-y-12 py-16 sm:py-20">
        <Suspense fallback={<p className="text-muted">{dict.account.loading}</p>}>
          <LessonForVisitor course={course} lesson={lesson} locale={locale} dict={dict} />
        </Suspense>
        <Link href={coursePath} className="group inline-flex items-center gap-2 font-semibold text-primary">
          <ForwardArrow className="rotate-180 rtl:rotate-0" />
          {dict.lesson.backToCourse}
        </Link>
      </Container>
    </>
  );
}

function Notice({ icon: Icon, children }: { icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 rounded-3xl border border-line bg-surface-2 p-5 sm:p-6">
      <Icon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-muted" />
      <div className="flex-1 space-y-4 leading-relaxed text-ink-2">{children}</div>
    </div>
  );
}

async function LessonForVisitor({
  course,
  lesson,
  locale,
  dict,
}: {
  course: Course;
  lesson: CourseLesson;
  locale: Locale;
  dict: Dictionary;
}) {
  await connection();
  const t = dict.lesson;
  const user = await getCurrentUser();
  const progress = await getCourseProgress(user?.id ?? null, course, new Date());
  const status = progress.lessons.find((item) => item.number === lesson.number);
  const coursePath = localePath(locale, `/learn/${course.slug}`);
  const lessonPath = `${coursePath}/${lesson.number}`;
  const signInPath = `${localePath(locale, "/account")}?next=${encodeURIComponent(lessonPath)}`;

  if (!status || status.state === "soon") {
    return (
      <Notice icon={Clock}>
        <p>
          {status?.publishAt
            ? fillNode(t.soonOn, "date", <LocalTime iso={status.publishAt} locale={locale} />)
            : t.soon}
        </p>
      </Notice>
    );
  }

  if (status.state === "locked") {
    const previous = lesson.number - 1;
    return (
      <Notice icon={Lock}>
        <p>{user ? t.locked : t.signInToContinue}</p>
        {user ? (
          <ButtonLink href={`${coursePath}/${previous}`} variant="secondary">
            {t.previous}
          </ButtonLink>
        ) : (
          <ButtonLink href={signInPath}>{dict.course.signIn}</ButtonLink>
        )}
      </Notice>
    );
  }

  // Open or done: the video is public, so lesson.youtubeId is set.
  const video = lesson.youtubeId ? <YouTubeEmbed id={lesson.youtubeId} title={lesson.title[locale]} /> : null;

  if (!user) {
    return (
      <>
        {video}
        <section aria-labelledby="questions-title" className="space-y-4">
          <h2 id="questions-title" className="font-display text-2xl font-semibold text-ink">
            {t.questionsTitle}
          </h2>
          <Notice icon={Lock}>
            <p>{t.signInToAnswer}</p>
            <ButtonLink href={signInPath}>{dict.course.signIn}</ButtonLink>
          </Notice>
        </section>
      </>
    );
  }

  const result = status.state === "done" ? await getLessonResult(user.id, course.slug, lesson.number) : null;
  const questions = result ? [] : await getLessonQuestions(course.slug, lesson.number);
  const nextStatus = progress.lessons.find((item) => item.number === lesson.number + 1);
  const isLast = lesson.number === course.lessons[course.lessons.length - 1].number;

  return (
    <>
      {video}
      <section aria-labelledby="questions-title" className="space-y-5">
        <h2 id="questions-title" className="font-display text-2xl font-semibold text-ink">
          {t.questionsTitle}
        </h2>
        {result ? (
          <div className="space-y-4">
            <p role="status" className="rounded-2xl bg-success-soft px-4 py-3 font-semibold text-ink">
              {fill(t.result, { n: formatNumber(locale, result.filter((item) => item.right).length) })}
            </p>
            <ol className="space-y-3">
              {result.map((item, index) => (
                <li key={index} className="flex gap-3 rounded-3xl border border-line bg-surface p-5">
                  {item.right ? (
                    <CheckCircle2 aria-label={t.right} className="mt-1 size-6 shrink-0 text-primary" />
                  ) : (
                    <XCircle aria-label={t.wrong} className="mt-1 size-6 shrink-0 text-danger-ink" />
                  )}
                  <div className="min-w-0 space-y-1">
                    <p lang="ar" dir="rtl" className="font-semibold leading-relaxed text-ink">
                      {item.text}
                    </p>
                    <p className="text-sm leading-relaxed text-ink-2">
                      <span className="text-muted">{t.yourAnswer}: </span>
                      <span lang="ar" dir="rtl">
                        {item.chosen}
                      </span>
                      <span className="sr-only"> ({item.right ? t.right : t.wrong})</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-3 pt-2">
              {nextStatus && (nextStatus.state === "open" || nextStatus.state === "done") && (
                <ButtonLink href={`${coursePath}/${nextStatus.number}`} arrow>
                  {t.next}
                </ButtonLink>
              )}
              {nextStatus?.state === "soon" && (
                <p className="text-ink-2">
                  {nextStatus.publishAt
                    ? fillNode(t.nextSoonOn, "date", <LocalTime iso={nextStatus.publishAt} locale={locale} />)
                    : t.nextSoon}
                </p>
              )}
              {isLast && progress.exam.state !== "locked" && (
                <ButtonLink href={`${coursePath}/exam`} arrow>
                  {t.toExam}
                </ButtonLink>
              )}
            </div>
          </div>
        ) : (
          <LessonQuiz
            series={course.slug}
            lesson={lesson.number}
            questions={questions}
            text={{ ...t, error: dict.account.error }}
          />
        )}
      </section>
    </>
  );
}
