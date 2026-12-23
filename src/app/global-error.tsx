"use client";

import "./globals.css";

// Shown when the [lang] layout itself fails, outside it (so without the header, the footer and the page's language):
// bilingual, like global-not-found.tsx. A page that fails inside the layout gets app/[lang]/error.tsx instead.
// Both buttons load the page fully: the layout's scripts (the visitor's theme among them) run only on a full load, and
// "Home" on the home page itself wouldn't change the address.
export default function GlobalError() {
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
              onClick={() => window.location.reload()}
              className="rounded-full bg-primary-fill px-5 py-2.5 text-sm font-semibold text-on-primary"
            >
              حاول مرة أخرى · Try again
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load on purpose, see above */}
            <a href="/" className="rounded-full border border-line-strong bg-surface px-5 py-2.5 text-sm font-semibold text-ink">
              الرئيسية · Home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
