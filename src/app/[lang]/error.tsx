"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import { useErrorText } from "@/components/layout/error-text";
import { StarOrnament } from "@/components/pattern";
import { buttonClasses, Container } from "@/components/ui";
import { fill } from "@/lib/text";

/**
 * Shown when a page fails on the server, for example when the database can't be reached: inside the site's layout and in
 * the page's language, instead of Next's English error screen. Errors in the layout itself go to app/global-error.tsx.
 */
export default function PageError({ error, retry }: { error: unknown; retry: () => void }) {
  const text = useErrorText();
  const { lang } = useParams<{ lang: string }>();
  const locale = isLocale(lang) ? lang : "ar";
  // Only the digest, which matches the server's log; the message never reaches the browser in production.
  const digest = error instanceof Error && "digest" in error && typeof error.digest === "string" ? error.digest : null;
  if (!text) throw error;

  return (
    <Container className="relative flex flex-col items-center overflow-hidden py-28 text-center sm:py-36">
      <StarOrnament className="absolute top-1/2 left-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 text-primary/10" />
      <h1 className="relative font-display text-3xl font-bold text-ink">{text.title}</h1>
      <p className="relative mt-3 max-w-md text-lg leading-relaxed text-muted">{text.body}</p>
      <div className="relative mt-10 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => retry()} className={buttonClasses({ size: "lg" })}>
          {text.retry}
        </button>
        <Link href={localePath(locale)} className={buttonClasses({ variant: "secondary", size: "lg" })}>
          {text.home}
        </Link>
      </div>
      {digest && (
        <p dir="ltr" className="relative mt-8 font-mono text-xs text-muted">
          {fill(text.code, { code: digest })}
        </p>
      )}
    </Container>
  );
}
