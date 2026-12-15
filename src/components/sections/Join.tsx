import { LazyDumbbell3D } from "../three/Lazy";
import { Reveal } from "../ui/Reveal";
import { WaitlistForm } from "../waitlist/WaitlistForm";
import { WaitlistCount } from "../waitlist/WaitlistCount";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import { site } from "@/lib/site";

export function Join({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <section id="join" className="relative scroll-mt-6 overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute start-1/2 top-1/2 h-[700px] w-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(79,184,255,0.16),transparent)] rtl:translate-x-1/2" />
        <div className="absolute end-0 top-1/4 size-[500px] rounded-full bg-[radial-gradient(closest-side,rgba(255,169,77,0.12),transparent)]" />
        <div className="grid-bg absolute inset-0" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="card relative overflow-hidden p-6 sm:p-10 lg:p-14">
          <div aria-hidden className="noise absolute inset-0" />
          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div>
              <Reveal>
                <p className="eyebrow mb-5">{t.join.eyebrow}</p>
                <h2 className="font-display text-4xl font-light leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
                  <span className="block font-normal">{t.join.titleA}</span>
                  <span className="text-gradient-brand block font-medium">{t.join.titleB}</span>
                </h2>
                <p className="mt-5 max-w-lg text-lg text-muted">{t.join.body}</p>
              </Reveal>
              <Reveal delay={0.1} className="mt-8 max-w-xl">
                {site.launched ? (
                  <a href={site.playStoreUrl} className="btn-primary">
                    {t.nav.getApp}
                  </a>
                ) : (
                  <WaitlistForm t={t.join} locale={locale} privacyHref={`/${locale}/privacy`} />
                )}
                <WaitlistCount template={t.join.count} className="mt-4 text-sm text-muted" />
              </Reveal>
            </div>
            <div className="relative h-[320px] sm:h-[420px] lg:h-[480px]">
              <div aria-hidden className="absolute inset-[15%] rounded-full bg-[radial-gradient(closest-side,rgba(79,184,255,0.35),transparent)] blur-2xl" />
              <LazyDumbbell3D className="absolute inset-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
