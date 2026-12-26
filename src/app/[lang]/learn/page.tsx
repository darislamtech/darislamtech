import type { Metadata } from "next";
import { Code, Construction, Cpu, GraduationCap, Megaphone, ScrollText, ShieldCheck, Target } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { curriculum } from "@/content/learn";
import { courses } from "@/content/courses";
import type { CurriculumColumn } from "@/content/types";
import { StudyTime } from "@/components/learn/study-time";
import { CtaPanel, PageHero } from "@/components/page-blocks";
import { Container, IconTile, toneDot, type Tone } from "@/components/ui";
import { cn } from "@/lib/cn";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return pageMetadata({ locale, dict, path: "/learn", title: dict.nav.learn, description: dict.learn.description });
}

// Each column of the map keeps its icon and tone (by stage and column id in src/content/learn.ts).
const columnStyle: Record<string, { icon: React.ComponentType<{ className?: string }>; tone: Tone }> = {
  "foundation/sharia": { icon: ScrollText, tone: "mint" },
  "foundation/tech": { icon: Code, tone: "blue" },
  "specialization/dawah": { icon: Megaphone, tone: "gold" },
  "specialization/atheism": { icon: ShieldCheck, tone: "rose" },
  "specialization/tech": { icon: Cpu, tone: "blue" },
};
const fallbackStyle = { icon: GraduationCap, tone: "mint" as Tone };

/**
 * «تعلّم»: our goal, then the curriculum map, stage by stage (foundation, then specialization), each stage's columns
 * side by side on wide screens and stacked on phones, each column's steps in order, without numbers (owner's choice).
 * Every path is made by our channel; its series and books are added to the steps as they are published: a step with a
 * series (src/content/courses.ts) links to it.
 */
export default async function LearnPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.learn;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        eyebrowTone="mint"
        title={t.title}
        description={t.description}
        crumbsLabel={dict.nav.breadcrumb}
        crumbs={[
          { href: localePath(locale), label: dict.nav.home },
          { href: localePath(locale, "/learn"), label: dict.nav.learn },
        ]}
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-tone-gold-soft px-4 py-2 text-sm font-semibold text-ink">
          <Construction aria-hidden="true" className="size-4 shrink-0 text-tone-gold" />
          {t.sectionStatus}
        </p>
      </PageHero>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="flex max-w-3xl gap-4 rounded-3xl border border-line bg-tone-gold-soft p-5 sm:p-6">
            <Target aria-hidden="true" className="mt-1 size-6 shrink-0 text-tone-gold" />
            <div>
              <p className="font-display text-lg font-semibold text-ink">{t.goalTitle}</p>
              <p className="mt-1 leading-relaxed text-ink-2">{t.goal}</p>
            </div>
          </div>
          {curriculum.map((stage, index) => (
            <section key={stage.id} aria-labelledby={`learn-${stage.id}`} className="mt-12">
              {/* The stages follow each other: a line down from the one before. */}
              {index > 0 && <span aria-hidden="true" className="mx-auto -mt-4 mb-8 block h-12 w-px bg-line-strong" />}
              {/* Centred, as on the owner's map: each stage heads the columns under it. */}
              <h2 id={`learn-${stage.id}`} className="text-center font-display text-2xl font-semibold text-ink sm:text-3xl">
                {stage.title[locale]}
              </h2>
              <div className={cn("mt-8 grid items-start gap-6", stage.columns.length > 2 ? "lg:grid-cols-3" : "lg:grid-cols-2")}>
                {stage.columns.map((column) => (
                  <Column
                    key={column.id}
                    column={column}
                    style={columnStyle[`${stage.id}/${column.id}`] ?? fallbackStyle}
                    locale={locale}
                    studyTime={dict.course.studyTime}
                  />
                ))}
              </div>
            </section>
          ))}
        </Container>
      </section>

      <CtaPanel
        title={t.suggestTitle}
        body={t.suggestBody}
        primary={{ href: localePath(locale, "/contact"), label: t.suggestCta }}
      />
    </>
  );
}

/** A column of the map: its title, then its branches side by side (stacked on phones), each with its steps in order. */
function Column({
  column,
  style,
  locale,
  studyTime,
}: {
  column: CurriculumColumn;
  style: { icon: React.ComponentType<{ className?: string }>; tone: Tone };
  locale: Locale;
  studyTime: string;
}) {
  const { icon: Icon, tone } = style;
  return (
    <article className="reveal rounded-3xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <IconTile tone={tone}>
          <Icon />
        </IconTile>
        <div>
          <h3 className="font-display text-xl font-semibold text-ink">{column.title[locale]}</h3>
          {column.subtitle && <p className="text-sm text-muted">{column.subtitle[locale]}</p>}
        </div>
      </div>
      <div className={cn("mt-6 grid gap-6", column.branches.length > 1 && "sm:grid-cols-2")}>
        {column.branches.map((branch) => (
          <div key={branch.id}>
            {branch.title && <h4 className="mb-3 text-sm font-semibold text-ink-2">{branch.title[locale]}</h4>}
            {/* The steps of a branch are followed in order, joined by a line. */}
            <ol className="relative space-y-3 before:absolute before:start-4 before:top-4 before:bottom-4 before:w-px before:bg-line-strong">
              {branch.steps.map((step) => {
                const course = courses.find((item) => item.step === step.id);
                return (
                <li key={step.id} className="relative flex gap-3">
                  {/* A dot on the line, level with the step's title; the steps carry no numbers. */}
                  <span aria-hidden="true" className="relative z-10 flex w-8 shrink-0 justify-center pt-[1.125rem]">
                    <span className={cn("size-3 rounded-full ring-4 ring-surface", toneDot[tone])} />
                  </span>
                  <div className="min-w-0 flex-1 rounded-2xl border border-line bg-surface-2 px-4 py-3">
                    <p className="font-semibold text-ink">{step.title[locale]}</p>
                    {step.topics && (
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {step.topics[locale].join(locale === "ar" ? "، " : ", ")}
                      </p>
                    )}
                    {course && (
                      <>
                        <Link
                          href={localePath(locale, `/learn/${course.slug}`)}
                          className="inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline"
                        >
                          {course.title[locale]}
                        </Link>
                        <p className="text-sm leading-relaxed text-muted">{course.description[locale]}</p>
                        <StudyTime course={course} locale={locale} text={studyTime} className="mt-2 text-sm" />
                      </>
                    )}
                  </div>
                </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </article>
  );
}
