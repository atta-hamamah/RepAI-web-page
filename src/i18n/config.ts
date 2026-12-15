export const locales = ["en", "ar", "fr", "es", "hi", "pt", "de", "tr", "id", "ja", "ko"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
  fr: "Français",
  es: "Español",
  hi: "हिन्दी",
  pt: "Português",
  de: "Deutsch",
  tr: "Türkçe",
  id: "Indonesia",
  ja: "日本語",
  ko: "한국어",
};

export const rtlLocales: readonly Locale[] = ["ar"];

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

export const dirOf = (locale: Locale) => (rtlLocales.includes(locale) ? "rtl" : "ltr");

/** Open Graph locale codes. */
export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  ar: "ar_AR",
  fr: "fr_FR",
  es: "es_ES",
  hi: "hi_IN",
  pt: "pt_BR",
  de: "de_DE",
  tr: "tr_TR",
  id: "id_ID",
  ja: "ja_JP",
  ko: "ko_KR",
};
