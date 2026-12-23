import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { courses } from "@/content/courses";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { getCurrentUser } from "@/lib/current-user";
import { getCourseStats, getLearnerTotals, RECENT_DAYS } from "@/lib/learning/stats";
import { fill, formatNumber } from "@/lib/text";
import { CourseStatsPanel } from "@/components/dashboard/course-stats";
import { StatTiles } from "@/components/dashboard/stat-tiles";
import { PageHero, PageLoading } from "@/components/page-blocks";
import { Container } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return {
    ...pageMetadata({ locale, dict, path: "/dashboard", title: dict.dashboard.title, description: dict.dashboard.description }),
    robots: { index: false, follow: false },
  };
}

/**
 * The owner's dashboard: how many learners signed up, how far they get in each series, and the questions they get wrong
 * most. Numbers only (lib/learning/stats.ts). Anyone else gets the "page not found" page. Linked from the owner's account page.
 */
export default function DashboardPage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  await connection();
  const user = await getCurrentUser();
  if (!user?.isOwner) notFound();

  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.dashboard;
  const number = (value: number) => formatNumber(locale, value);
  const now = new Date();
  const [totals, courseStats] = await Promise.all([
    getLearnerTotals(now),
    Promise.all(courses.map((course) => getCourseStats(course, now))),
  ]);

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        eyebrowTone="gold"
        title={t.title}
        description={t.description}
        crumbsLabel={dict.nav.breadcrumb}
        crumbs={[
          { href: localePath(locale), label: dict.nav.home },
          { href: localePath(locale, "/account"), label: dict.account.title },
          { href: localePath(locale, "/dashboard"), label: t.title },
        ]}
      />
      <Container className="max-w-5xl space-y-16 py-16 sm:py-20">
        <section aria-labelledby="learners-title" className="space-y-5">
          <h2 id="learners-title" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            {t.learners}
          </h2>
          <StatTiles
            stats={[
              { label: t.accounts, value: number(totals.accounts) },
              { label: fill(t.newAccounts, { days: number(RECENT_DAYS) }), value: number(totals.newAccounts) },
              { label: fill(t.active, { days: number(RECENT_DAYS) }), value: number(totals.active), note: t.activeNote },
            ]}
          />
        </section>
        {courses.map((course, index) => (
          <CourseStatsPanel key={course.slug} course={course} stats={courseStats[index]} locale={locale} dict={dict} />
        ))}
      </Container>
    </>
  );
}
