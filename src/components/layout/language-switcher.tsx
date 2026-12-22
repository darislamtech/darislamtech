"use client";

import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { rememberLocale } from "@/lib/locale-cookie";

type LanguageSwitcherProps = {
  locale: Locale;
  /** Names the target language, in that language. */
  label: string;
  className?: string;
};

/** In the header next to the theme toggle: an icon only (owner, 2026-12-22), the same size as the toggle. */
export function LanguageSwitcher({ locale, label, className }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const target: Locale = locale === "ar" ? "en" : "ar";
  const rest = pathname.split("/").slice(2).join("/");

  // Remember the choice before leaving: the Arabic home page is "/", which opens in the saved language.
  function rememberChoice() {
    rememberLocale(target);
  }

  // A plain link (full page load), not next/link: next/link would prefetch "/" while the cookie still says English,
  // keep the proxy's redirect to /en, and reuse it on click. Changing language reloads the whole page anyway
  // (<html lang dir> changes).
  return (
    <a
      href={localePath(target, rest ? `/${rest}` : "")}
      hrefLang={target}
      lang={target}
      aria-label={label}
      title={label}
      onClick={rememberChoice}
      className={cn(
        "relative grid size-9 place-items-center rounded-full text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink max-sm:before:absolute max-sm:before:-inset-1",
        className,
      )}
    >
      <Languages aria-hidden="true" className="size-[1.1rem]" />
    </a>
  );
}
