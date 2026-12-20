import { Suspense } from "react";
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale, type Dictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { ResetPasswordForm } from "@/components/account/reset-password-form";
import { PageHero } from "@/components/page-blocks";
import { ButtonLink, Container } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return {
    ...pageMetadata({
      locale,
      dict,
      path: "/account/reset-password",
      title: dict.account.reset.title,
      description: dict.account.reset.description,
    }),
    robots: { index: false, follow: false },
  };
}

/** Where the "new password" email's link lands: Better Auth checks the link, then sends `?token=` (or `?error=`). */
export default async function ResetPasswordPage({ searchParams }: PageProps<"/[lang]/account/reset-password">) {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.account;
  const accountPath = localePath(locale, "/account");

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        eyebrowTone="blue"
        title={t.reset.title}
        description={t.reset.description}
        crumbsLabel={dict.nav.breadcrumb}
        crumbs={[
          { href: localePath(locale), label: dict.nav.home },
          { href: accountPath, label: t.title },
          { href: localePath(locale, "/account/reset-password"), label: t.reset.title },
        ]}
      />
      <Container className="max-w-xl py-16 sm:py-20">
        <Suspense fallback={<p className="text-muted">{t.loading}</p>}>
          <ResetForRequest searchParams={searchParams} text={t} accountPath={accountPath} />
        </Suspense>
      </Container>
    </>
  );
}

async function ResetForRequest({
  searchParams,
  text,
  accountPath,
}: {
  searchParams: PageProps<"/[lang]/account/reset-password">["searchParams"];
  text: Dictionary["account"];
  accountPath: string;
}) {
  const { token } = await searchParams;
  if (typeof token !== "string" || token === "") {
    return (
      <div className="space-y-5">
        <p role="alert" className="rounded-2xl bg-danger-soft px-4 py-3 leading-relaxed text-danger-ink">
          {text.reset.invalid}
        </p>
        <ButtonLink href={accountPath} size="lg">
          {text.reset.toSignIn}
        </ButtonLink>
      </div>
    );
  }
  return <ResetPasswordForm token={token} text={text} accountPath={accountPath} />;
}
