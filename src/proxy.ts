import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, localePath, type Locale } from "@/i18n/config";

// The Arabic home page lives at the domain root "/" (Google reads the site name from there), so "/ar" moves there for
// good. A visit to "/" or to a path without a locale opens in the language the visitor last read the site in (cookie
// set by components/layout/remember-locale.tsx and the language switcher); on a first visit, English when the
// browser's main language is English, otherwise Arabic.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === `/${defaultLocale}` || pathname === `/${defaultLocale}/`) {
    request.nextUrl.pathname = localePath(defaultLocale);
    const response = NextResponse.redirect(request.nextUrl, 308);
    // Opening "/ar" is choosing Arabic: remember it like the language switcher does, so "/" doesn't send the
    // visitor back to English.
    response.cookies.set(LOCALE_COOKIE, defaultLocale, { path: "/", maxAge: LOCALE_COOKIE_MAX_AGE, sameSite: "lax" });
    return response;
  }

  const firstSegment = pathname.split("/")[1] ?? "";
  if (isLocale(firstSegment)) return;

  const locale = preferredLocale(request);
  const isRoot = pathname === "/";
  if (isRoot && locale === defaultLocale) {
    // Serve the Arabic home page at "/" itself, without a redirect. Next replaces the Vary header on the rewritten
    // page, so this relies on the proxy running on every request before the page cache (as on Vercel).
    request.nextUrl.pathname = `/${defaultLocale}`;
    return NextResponse.rewrite(request.nextUrl);
  }

  // Temporary redirect: the target depends on the visitor, so caches must vary on what decided it.
  request.nextUrl.pathname = `/${locale}${isRoot ? "" : pathname}`;
  const response = NextResponse.redirect(request.nextUrl);
  response.headers.set("Vary", "Cookie, Accept-Language");
  return response;
}

function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && isLocale(saved)) return saved;

  // The browser's main language is the Accept-Language entry with the highest quality (the first one wins ties;
  // q=0 means "not acceptable").
  let main = "";
  let mainQuality = 0;
  for (const entry of (request.headers.get("accept-language") ?? "").split(",")) {
    const [rawTag, ...params] = entry.split(";").map((part) => part.trim());
    const qParam = params.find((param) => param.toLowerCase().startsWith("q="));
    const quality = qParam ? Number(qParam.slice(2)) : 1;
    if (rawTag && quality > mainQuality) {
      main = rawTag.toLowerCase().split("-")[0];
      mainQuality = quality;
    }
  }
  return main === "en" ? "en" : defaultLocale;
}

export const config = {
  // Skip Next.js internals, API routes (they have no locale) and files with an extension (favicon.ico, images, ...).
  matcher: ["/((?!_next|api/|.*\\..*).*)"],
};
