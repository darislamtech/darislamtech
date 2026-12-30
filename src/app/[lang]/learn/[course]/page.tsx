import { Suspense } from "react";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ClipboardCheck, Info } from "lucide-react";
import { siteConfig } from "@/config/site";
import { courses, getCourse } from "@/content/courses";
import type { Course } from "@/content/types";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary, getLocale, type Dictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { getCurrentUser } from "@/lib/current-user";
import { isPublished } from "@/lib/learning/course";
import { getCourseProgress } from "@/lib/learning/progress";
import { fill, formatNumber } from "@/lib/text";
import { LessonList } from "@/components/learn/lesson-list";
import { StudyTime } from "@/components/learn/study-time";
import { YouTubeEmbed } from "@/components/video/youtube-embed";
import { PageHero, PageLoading } from "@/components/page-blocks";
import { ShareButton } from "@/components/share-button";
import { ButtonLink, Container, IconTile } from "@/components/ui";

export function generateStaticParams() {
  return courses.map((course) => ({ course: course.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/learn/[course]">): Promise<Metadata> {
  const course = getCourse((await params).course);
  if (!course) return {};
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return pageMetadata({
    locale,
    dict,
    path: `/learn/${course.slug}`,
    title: course.title[locale],
    description: course.description[locale],
  });
}

/**
 * A series: its introduction, how it is graded, its lessons in order (each one's state for the visitor: done, open, locked or coming
 * soon), and its final exam. The titles are in the static page; the states stream in once the visitor is read.
 */
export default function CoursePage({ params }: PageProps<"/[lang]/learn/[course]">) {
  // The params are known on a page load (generateStaticParams); on a client navigation the shared shell shows first.
  return (
    <Suspense fallback={<PageLoading />}>
      <CoursePageContent params={params} />
    </Suspense>
  );
}

async function CoursePageContent({ params }: { params: PageProps<"/[lang]/learn/[course]">["params"] }) {
  const course = getCourse((await params).course);
  if (!course) notFound();
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.course;
  const coursePath = localePath(locale, `/learn/${course.slug}`);

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        eyebrowTone="mint"
        title={course.title[locale]}
        description={course.description[locale]}
        crumbsLabel={dict.nav.breadcrumb}
        crumbs={[
          { href: localePath(locale), label: dict.nav.home },
          { href: localePath(locale, "/learn"), label: dict.nav.learn },
          { href: coursePath, label: course.title[locale] },
        ]}
      >
        <StudyTime course={course} locale={locale} text={t.studyTime} />
        <div className="mt-6">
          <ShareButton
            url={`${siteConfig.url}${coursePath}`}
            title={course.title[locale]}
            shareText={fill(t.shareText, {
              course: course.title[locale],
              lessons: formatNumber(locale, course.lessons.length),
            })}
            label={t.share}
            text={dict.share}
          />
        </div>
      </PageHero>

      <Container className="max-w-4xl space-y-14 py-16 sm:py-20">
        <CourseIntro slug={course.slug} locale={locale} />

        <section aria-labelledby="grading-title" className="flex gap-4 rounded-3xl border border-line bg-tone-gold-soft p-5 sm:p-6">
          <Info aria-hidden="true" className="mt-1 size-6 shrink-0 text-tone-gold" />
          <div className="space-y-2">
            <h2 id="grading-title" className="font-display text-lg font-semibold text-ink">
              {t.gradingTitle}
            </h2>
            <ul className="list-disc space-y-1.5 ps-5 leading-relaxed text-ink-2">
              {t.grading.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="lessons-title" className="space-y-6">
          <h2 id="lessons-title" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            {t.lessonsTitle}
          </h2>
          <Suspense fallback={<LessonList course={course} statuses={null} locale={locale} text={t} />}>
            <LessonsForVisitor course={course} locale={locale} dict={dict} />
          </Suspense>
        </section>

        <section aria-labelledby="exam-title" className="flex flex-col gap-5 rounded-3xl border border-line bg-surface p-5 shadow-panel sm:flex-row sm:items-center sm:p-6">
          <IconTile tone="rose">
            <ClipboardCheck />
          </IconTile>
          <div className="flex-1 space-y-1">
            <h2 id="exam-title" className="font-display text-xl font-semibold text-ink">
              {t.examTitle}
            </h2>
            <p className="leading-relaxed text-ink-2">{t.examBody}</p>
          </div>
          <ButtonLink href={`${coursePath}/exam`} variant="secondary" arrow>
            {t.toExam}
          </ButtonLink>
        </section>
      </Container>
    </>
  );
}

/**
 * The series' introduction, for everyone, once its video is public. Part of the static page, checked again every few
 * minutes, so it appears by itself at its time and never pushes the page down while loading.
 */
async function CourseIntro({ slug, locale }: { slug: string; locale: Locale }) {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });

  const intro = getCourse(slug)?.intro;
  if (!intro || !isPublished(intro, new Date())) return null;
  return (
    <section aria-labelledby="intro-title" className="space-y-6">
      <h2 id="intro-title" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
        {intro.title[locale]}
      </h2>
      <YouTubeEmbed id={intro.youtubeId} title={intro.title[locale]} />
    </section>
  );
}

/** The lessons with their states for this visitor; a visitor who isn't signed in is invited to sign in. */
async function LessonsForVisitor({ course, locale, dict }: { course: Course; locale: Locale; dict: Dictionary }) {
  await connection();
  const user = await getCurrentUser();
  const progress = await getCourseProgress(user?.id ?? null, course, new Date());
  const t = dict.course;
  const signInPath = `${localePath(locale, "/account")}?next=${encodeURIComponent(localePath(locale, `/learn/${course.slug}`))}`;

  return (
    <div className="space-y-6">
      {!user && (
        <div className="flex flex-col gap-4 rounded-3xl border border-line bg-tone-blue-soft p-5 sm:flex-row sm:items-center">
          <p className="flex-1 leading-relaxed text-ink">{t.signInBanner}</p>
          <ButtonLink href={signInPath}>{t.signIn}</ButtonLink>
        </div>
      )}
      <LessonList course={course} statuses={progress.lessons} locale={locale} text={t} />
    </div>
  );
}
