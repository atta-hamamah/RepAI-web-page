import { ArrowRight, Play } from "lucide-react";
import { HeroBento } from "./HeroBento";
import { Reveal } from "../ui/Reveal";
import { WaitlistCount } from "../waitlist/WaitlistCount";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { site } from "@/lib/site";

export function Hero({ t }: { t: Dictionary }) {
  const joinHref = site.launched ? site.playStoreUrl : "#join";
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-10 sm:pt-36">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10 h-[900px]" />
      <div aria-hidden className="pointer-events-none absolute -top-40 start-1/2 -z-10 h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(79,184,255,0.18),transparent)] rtl:translate-x-1/2" />
      <div aria-hidden className="pointer-events-none absolute top-40 -end-40 -z-10 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(155,140,255,0.14),transparent)]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow mb-6">{t.hero.eyebrow}</p>
            <h1 className="font-display text-[clamp(2.75rem,6.6vw,5.6rem)] font-light leading-[0.98] tracking-[-0.035em] text-balance">
              <span className="block font-normal">{t.hero.titleA}</span>
              <span className="text-gradient-brand block pb-2 font-medium">{t.hero.titleB}</span>
            </h1>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:pb-4" delay={0.15}>
            <p className="text-lg leading-relaxed text-muted text-pretty">{t.hero.lede}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={joinHref} className="btn-primary">
                {site.launched ? t.nav.getApp : t.hero.ctaPrimary}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
              </a>
              <a href="#how" className="btn-ghost">
                <Play className="size-4" aria-hidden />
                {t.hero.ctaSecondary}
              </a>
            </div>
            <WaitlistCount template={t.join.count} className="mt-5 text-sm text-muted" />
          </Reveal>
        </div>

        <HeroBento t={t.hero} joinHref={joinHref} />
      </div>
    </section>
  );
}
