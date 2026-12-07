import { locales, type Locale, type LocalizedText } from "./i18n";

/** Data files may hold a plain string (same in every language) or a LocalizedText. */
export function pick(value: string | LocalizedText, locale: Locale): string {
  return typeof value === "string" ? value : value[locale];
}

/**
 * Wraps a single string of source text (supplied in one language only) into
 * a LocalizedText that repeats it for every locale. Use this for content
 * that hasn't been translated yet — it keeps the untranslated text visible
 * to every visitor instead of silently disappearing in other languages,
 * and the single call site makes it easy to find and replace once real
 * translations exist.
 */
export function sameText(text: string): LocalizedText {
  return Object.fromEntries(locales.map((l) => [l, text])) as LocalizedText;
}

/** Shorthand for building a fully-translated LocalizedText: tr(az, en, ru). */
export function tr(az: string, en: string, ru: string): LocalizedText {
  return { az, en, ru };
}

export const intlLocale: Record<Locale, string> = { az: "az", en: "en", ru: "ru" };
