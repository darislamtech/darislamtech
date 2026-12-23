"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import { useErrorText } from "@/components/layout/error-text";
import { StarOrnament } from "@/components/pattern";
import { buttonClasses, Container } from "@/components/ui";

/**
 * Shown when a page fails, on the server (the database can't be reached, say) or in the browser: inside the site's layout
 * and in the page's language, instead of Next's English error screen. Errors in the layout itself go to
 * app/global-error.tsx.
 */
export default function PageError({ error, retry }: { error: unknown; retry: () => void }) {
  const text = useErrorText();
  const { lang } = useParams<{ lang: string }>();
  const locale = isLocale(lang) ? lang : "ar";
  // Only the digest, which matches the server's log; the message never reaches the browser in production.
  const digest = error instanceof Error && "digest" in error && typeof error.digest === "string" ? error.digest : null;
  const heading = useRef<HTMLHeadingElement>(null);
  // The page changed without the reader asking: move to the heading, so a screen reader announces it and the keyboard
  // starts here, also after "Try again" fails. Not when something else already has the focus.
  useEffect(() => {
    if (document.activeElement === document.body) heading.current?.focus();
  }, [error]);
  if (!text) throw error;

  return (
    <Container className="relative flex flex-col items-center overflow-hidden py-28 text-center sm:py-36">
      <StarOrnament className="absolute top-1/2 left-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 text-primary/10" />
      <h1 ref={heading} tabIndex={-1} className="relative font-display text-3xl font-bold text-ink focus:outline-none">
        {text.title}
      </h1>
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
        <p className="relative mt-8 text-xs text-muted">
          {text.code}{" "}
          <span dir="ltr" className="font-mono">
            {digest}
          </span>
        </p>
      )}
    </Container>
  );
}
