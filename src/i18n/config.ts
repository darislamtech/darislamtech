export const locales = ["ar", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ar";

/** Cookie holding the language the visitor last read the site in (or chose with the switcher); read by src/proxy.ts. */
export const LOCALE_COOKIE = "locale";

/** How long the language cookie lasts: one year, in seconds. */
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDirection(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}

/**
 * Prefixes an internal path with the locale: localePath("ar", "/products") -> "/ar/products". The Arabic home page
 * is the domain root "/" (Google takes the site name from the root; src/proxy.ts serves it there), the English one "/en".
 */
export function localePath(locale: Locale, path = "") {
  if (locale === defaultLocale && path === "") return "/";
  return `/${locale}${path}`;
}
