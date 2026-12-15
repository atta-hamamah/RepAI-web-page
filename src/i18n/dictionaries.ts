import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  ar: () => import("./dictionaries/ar").then((m) => m.default),
  fr: () => import("./dictionaries/fr").then((m) => m.default),
  es: () => import("./dictionaries/es").then((m) => m.default),
  hi: () => import("./dictionaries/hi").then((m) => m.default),
  pt: () => import("./dictionaries/pt").then((m) => m.default),
  de: () => import("./dictionaries/de").then((m) => m.default),
  tr: () => import("./dictionaries/tr").then((m) => m.default),
  id: () => import("./dictionaries/id").then((m) => m.default),
  ja: () => import("./dictionaries/ja").then((m) => m.default),
  ko: () => import("./dictionaries/ko").then((m) => m.default),
};

/** Locale of the current request, from the [lang] root segment. */
export async function getLocale(): Promise<Locale> {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  return locale;
}

export async function getDictionary(locale?: Locale): Promise<Dictionary> {
  return dictionaries[locale ?? (await getLocale())]();
}

export type { Dictionary };
