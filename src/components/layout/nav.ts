import { showEntertainment } from "@/config/site";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export type NavItem = { href: string; label: string };

/** Main sections. Home is reached through the logo; the account is the header's button. */
export function getNavItems(locale: Locale, dict: Dictionary): NavItem[] {
  return [
    { href: localePath(locale, "/learn"), label: dict.nav.learn },
    ...(showEntertainment ? [{ href: localePath(locale, "/entertainment"), label: dict.nav.entertainment }] : []),
    { href: localePath(locale, "/products"), label: dict.nav.products },
    { href: localePath(locale, "/content"), label: dict.nav.content },
    { href: localePath(locale, "/about"), label: dict.nav.about },
    { href: localePath(locale, "/contact"), label: dict.nav.contact },
  ];
}

/**
 * Mobile menu: home, then the main sections; the account is the menu's button. "Contribute" (owner, 2026-12-22) and
 * "Support us" live in the footer only.
 */
export function getAllNavItems(locale: Locale, dict: Dictionary): NavItem[] {
  return [{ href: localePath(locale), label: dict.nav.home }, ...getNavItems(locale, dict)];
}
