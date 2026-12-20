"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";

const subscribe = () => () => {};

/**
 * A date and time in the visitor's own time zone. The server doesn't know that zone, so it renders the date alone (in
 * UTC); the browser then shows the date with the time.
 */
export function LocalTime({ iso, locale }: { iso: string; locale: Locale }) {
  const inBrowser = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const date = new Date(iso);
  const text = inBrowser
    ? new Intl.DateTimeFormat(locale, { dateStyle: "long", timeStyle: "short" }).format(date)
    : new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(date);
  return <time dateTime={iso}>{text}</time>;
}
