export const locales = ["en", "ar", "fr", "es", "hi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
  fr: "Français",
  es: "Español",
  hi: "हिन्दी",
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
};
