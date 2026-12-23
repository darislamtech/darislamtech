"use client";

import Link from "next/link";
import "./globals.css";

// Shown when the [lang] layout itself fails, outside it (so without the header, the footer and the page's language):
// bilingual, like global-not-found.tsx. A page that fails inside the layout gets app/[lang]/error.tsx instead.
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="grid min-h-screen place-items-center bg-paper px-4 text-center font-sans">
        <title>حدث خطأ | دار الإسلام والتقنية</title>
        <main>
          <h1 className="text-2xl font-bold text-ink">حدث خطأ</h1>
          <p lang="en" dir="ltr" className="mt-2 text-muted">
            Something went wrong
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => retry()}
              className="rounded-full bg-primary-fill px-5 py-2.5 text-sm font-semibold text-on-primary"
            >
              حاول مرة أخرى · Try again
            </button>
            <Link
              href="/"
              prefetch={false}
              className="rounded-full border border-line-strong bg-surface px-5 py-2.5 text-sm font-semibold text-ink"
            >
              الرئيسية · Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
