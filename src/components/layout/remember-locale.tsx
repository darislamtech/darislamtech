"use client";

import { useEffect } from "react";
import type { Locale } from "@/i18n/config";
import { rememberLocale } from "@/lib/locale-cookie";

/**
 * Remembers the language of the page being read. The Arabic home page is "/", which src/proxy.ts shows in the saved
 * language, so without this a visitor reading Arabic with an English browser would land on the English home page.
 */
export function RememberLocale({ locale }: { locale: Locale }) {
  useEffect(() => {
    rememberLocale(locale);
  }, [locale]);
  return null;
}
