import Link from "next/link";
import { UserRound } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Logo } from "../brand";
import { HeaderShell } from "./header-shell";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "../theme/theme-toggle";
import { MobileMenu } from "./mobile-menu";
import { getAllNavItems, getNavItems } from "./nav";
import { NavLink } from "./nav-link";
import { ButtonLink } from "../ui";

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = getNavItems(locale, dict);
  const cta = { href: localePath(locale, "/contribute"), label: dict.nav.contribute };

  return (
    <HeaderShell>
      {/* Phones: a smaller gap, so the English logo and the three buttons fit at 320px. */}
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-4 max-sm:gap-2 sm:px-6 lg:h-[4.5rem] lg:px-8">
        <Link href={localePath(locale)} aria-label={`${dict.brand.name} – ${dict.nav.home}`} className="shrink-0 rounded-lg">
          <Logo name={dict.brand.short} descriptor={dict.brand.descriptor} />
        </Link>

        {/* 1024 to 1280px is tight in English: smaller gaps there keep the last button on screen. */}
        <nav aria-label={dict.nav.label} className="hidden lg:ms-2 lg:block">
          <ul className="flex items-center gap-4 xl:gap-7">
            {items.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="block py-3 text-[0.925rem] font-medium whitespace-nowrap text-ink-2 transition-colors hover:text-primary aria-[current=page]:text-primary"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Phones: the theme, language and menu buttons look 36px but take taps over 44px (an invisible ::before);
            the 8px gap keeps those areas from overlapping. */}
        <div className="ms-auto flex items-center gap-1.5 max-sm:gap-2">
          {/* Phones reach the account through the menu, so the logo and three buttons still fit at 320px. */}
          <Link
            href={localePath(locale, "/account")}
            className="hidden h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium whitespace-nowrap text-ink-2 lg:max-xl:px-2 transition-colors hover:bg-paper-2 hover:text-ink sm:inline-flex"
          >
            <UserRound aria-hidden="true" className="size-4" />
            {dict.nav.account}
          </Link>
          <ThemeToggle label={dict.nav.theme} />
          <LanguageSwitcher
            locale={locale}
            label={dict.nav.switchLanguage}
            ariaLabel={dict.nav.switchLanguageLabel}
          />
          <ButtonLink href={cta.href} size="sm" className="hidden sm:inline-flex">
            {cta.label}
          </ButtonLink>
          <MobileMenu
            items={getAllNavItems(locale, dict)}
            cta={cta}
            labels={{
              open: dict.nav.openMenu,
              close: dict.nav.closeMenu,
              nav: dict.nav.label,
            }}
          />
        </div>
      </div>
    </HeaderShell>
  );
}
