import type { Locale, Translation } from "./types";

export const locales: Locale[] = ["zh-CN", "en-US"];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getText(translation: Translation, locale: Locale) {
  return translation[locale] || translation["zh-CN"];
}