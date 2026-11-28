import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import { site } from "@/lib/site";

export function LegalPage({ t, locale, title, children }: { t: Dictionary; locale: Locale; title: string; children: ReactNode }) {
  return (
    <>
      <Header t={t} locale={locale} home={false} />
      <main id="main" className="relative pt-32 pb-24">
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-x-0 top-0 -z-10 h-[500px]" />
        <article className="mx-auto max-w-3xl px-5 sm:px-8">
          <a href={`/${locale}`} className="inline-flex items-center gap-2 text-sm text-muted hover:text-text">
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
            {t.legal.back}
          </a>
          <h1 className="mt-6 font-display text-4xl font-normal tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-faint">
            {t.legal.updated}: <time dateTime={site.legalUpdated}>{site.legalUpdated}</time>
          </p>
          {locale !== "en" && <p className="mt-4 rounded-2xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-muted">{t.legal.englishOnly}</p>}
          <div
            lang="en"
            dir="ltr"
            className="mt-10 space-y-5 text-[15px] leading-relaxed text-muted [&_a]:text-sky [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-text [&_h3]:mt-6 [&_h3]:font-medium [&_h3]:text-text [&_li]:ms-5 [&_li]:list-disc [&_li]:ps-1 [&_ol>li]:list-decimal [&_strong]:text-text [&_ul]:space-y-2"
          >
            {children}
          </div>
        </article>
      </main>
      <Footer t={t} locale={locale} />
    </>
  );
}
