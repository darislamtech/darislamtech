import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { PartyPopper } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getCourse } from "@/content/courses";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary, getLocale, type Dictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { getCompletion } from "@/lib/learning/questions";
import { fill, formatNumber } from "@/lib/text";
import { LogoMark } from "@/components/brand";
import { PageLoading } from "@/components/page-blocks";
import { CongratsShare } from "@/components/learn/congrats-share";
import { ButtonLink, Container } from "@/components/ui";

export function generateStaticParams() {
  // Cache Components needs one param; every real code is read from the database at request time.
  return [{ code: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/congrats/[code]">): Promise<Metadata> {
  const { code } = await params;
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return {
    ...pageMetadata({ locale, dict, path: `/congrats/${code}`, title: dict.congrats.title, description: dict.congrats.description }),
    // A learner's own page, shared by them: kept out of search results.
    robots: { index: false, follow: false },
  };
}

/**
 * The congratulation of a learner who passed a series, reached by the random code in its link. It shows only their
 * name (as it is now on their account), the series, the result and the date; it goes when the account is deleted.
 */
export default function CongratsPage({ params }: PageProps<"/[lang]/congrats/[code]">) {
  // The params are known on a page load (generateStaticParams); on a client navigation the shared shell shows first.
  return (
    <Suspense fallback={<PageLoading />}>
      <CongratsPageContent params={params} />
    </Suspense>
  );
}

async function CongratsPageContent({ params }: { params: PageProps<"/[lang]/congrats/[code]">["params"] }) {
  const { code } = await params;
  const locale = await getLocale();
  const dict = await getDictionary();
  return (
    <Container className="max-w-3xl py-16 sm:py-24">
      <Suspense fallback={<p className="text-muted">{dict.account.loading}</p>}>
        <Congratulation code={code} locale={locale} dict={dict} />
      </Suspense>
    </Container>
  );
}

async function Congratulation({ code, locale, dict }: { code: string; locale: Locale; dict: Dictionary }) {
  await connection();
  const completion = await getCompletion(code);
  const course = completion ? getCourse(completion.series) : undefined;
  if (!completion || !course) notFound();

  const t = dict.congrats;
  const courseTitle = course.title[locale];
  const score = formatNumber(locale, completion.score);
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(completion.completedAt);
  const line = fill(t.body, { course: courseTitle, score });
  const url = `${siteConfig.url}${localePath(locale, `/congrats/${code}`)}`;

  return (
    <div className="space-y-10">
      <article className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-8 text-center shadow-panel sm:p-12">
        <LogoMark className="mx-auto h-16" />
        <p className="mt-6 inline-flex items-center gap-2 font-display text-2xl font-semibold text-primary">
          <PartyPopper aria-hidden="true" className="size-6" />
          {t.heading}
        </p>
        <h1 className="mt-4 font-display text-4xl leading-tight font-bold break-words text-ink sm:text-5xl">
          {completion.name}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-2">{line}</p>
        <p className="mt-3 text-muted">{fill(t.date, { date })}</p>
        <p className="mt-6 font-semibold text-ink">{t.dua}</p>
      </article>

      <CongratsShare
        url={url}
        shareText={fill(t.shareText, { course: courseTitle, score })}
        rtl={locale === "ar"}
        card={{
          heading: t.heading,
          name: completion.name,
          line,
          date: fill(t.date, { date }),
          site: "darislamtech.com",
          brand: dict.brand.name,
        }}
        text={{ share: t.share, whatsapp: t.whatsapp, facebook: t.facebook, x: t.x, copy: t.copy, copied: t.copied, image: t.image }}
      />

      <ButtonLink href={localePath(locale, `/learn/${course.slug}`)} variant="secondary" arrow>
        {t.learnMore}
      </ButtonLink>
    </div>
  );
}
