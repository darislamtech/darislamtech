// Small text helpers for the dictionaries' templates.
import type { Locale } from "@/i18n/config";

/** Fills a dictionary template's `{name}` placeholders, e.g. fill("{done} of {total}", { done: 3, total: 33 }). */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

/** A number in the page's language (Arabic-Indic digits on Arabic pages, as elsewhere on the site). */
export function formatNumber(locale: Locale, value: number): string {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value);
}

/** Like `fill`, for one placeholder that takes an element (such as a <LocalTime>). */
export function fillNode(template: string, key: string, node: React.ReactNode): React.ReactNode {
  const [before, ...rest] = template.split(`{${key}}`);
  if (rest.length === 0) return template;
  return (
    <>
      {before}
      {node}
      {rest.join(`{${key}}`)}
    </>
  );
}
