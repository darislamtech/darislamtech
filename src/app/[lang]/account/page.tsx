import { Suspense } from "react";
import type { Metadata } from "next";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary, getLocale, type Dictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { AccountPanel } from "@/components/account/account-panel";
import { PageHero } from "@/components/page-blocks";
import { Container } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return {
    ...pageMetadata({ locale, dict, path: "/account", title: dict.account.title, description: dict.account.description }),
    // A personal page: kept out of search results and out of the sitemap.
    robots: { index: false, follow: false },
  };
}

/**
 * The learner's account: the ways to sign in (Google, Facebook, email and password); once signed in, the profile,
 * the progress in each series and in the path, sign-out and delete. Linked from the header.
 */
export default async function AccountPage({ searchParams }: PageProps<"/[lang]/account">) {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.account;
  const accountPath = localePath(locale, "/account");

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        eyebrowTone="blue"
        title={t.title}
        description={t.description}
        crumbsLabel={dict.nav.breadcrumb}
        crumbs={[
          { href: localePath(locale), label: dict.nav.home },
          { href: accountPath, label: t.title },
        ]}
      />

      <Container className="max-w-3xl py-16 sm:py-20">
        <Suspense fallback={<p className="text-muted">{t.loading}</p>}>
          <AccountPanelForRequest searchParams={searchParams} locale={locale} dict={dict} accountPath={accountPath} />
        </Suspense>
      </Container>
    </>
  );
}

/** Only a path on this site in the page's language (`/ar/learn/aqeedah/3`), so `?next=` can't send anyone elsewhere. */
function safeReturnPath(value: string | string[] | undefined, locale: Locale): string | null {
  if (typeof value !== "string") return null;
  return new RegExp(`^/${locale}/[a-z0-9/-]{0,120}$`).test(value) && !value.includes("//") ? value : null;
}

/** Reads the request: the session cookie, `?error=` from a failed sign-in, and `?next=` from a lesson's sign-in link. */
async function AccountPanelForRequest({
  searchParams,
  locale,
  dict,
  accountPath,
}: {
  searchParams: PageProps<"/[lang]/account">["searchParams"];
  locale: Locale;
  dict: Dictionary;
  accountPath: string;
}) {
  const { error, next } = await searchParams;
  return (
    <AccountPanel
      locale={locale}
      dict={dict}
      accountPath={accountPath}
      returnTo={safeReturnPath(next, locale) ?? accountPath}
      error={typeof error === "string" ? error : error ? "" : null}
    />
  );
}
