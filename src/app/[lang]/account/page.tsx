import { Suspense } from "react";
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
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
 * The learner's account: Google sign-in, then name and email with sign-out and delete. Not linked from the site yet;
 * the header gets an entry once the lesson questions use accounts.
 */
export default async function AccountPage({ searchParams }: PageProps<"/[lang]/account">) {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.account;
  const returnTo = localePath(locale, "/account");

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
          { href: returnTo, label: t.title },
        ]}
      />

      <Container className="max-w-2xl py-16 sm:py-20">
        <Suspense fallback={<p className="text-muted">{t.loading}</p>}>
          <AccountPanelForRequest searchParams={searchParams} text={t} returnTo={returnTo} />
        </Suspense>
      </Container>
    </>
  );
}

/** Reads the request (the session cookie and `?error=` from a failed Google sign-in), so it streams in. */
async function AccountPanelForRequest({
  searchParams,
  text,
  returnTo,
}: {
  searchParams: PageProps<"/[lang]/account">["searchParams"];
  text: Dictionary["account"];
  returnTo: string;
}) {
  const { error } = await searchParams;
  return <AccountPanel text={text} returnTo={returnTo} signInFailed={error !== undefined} />;
}
