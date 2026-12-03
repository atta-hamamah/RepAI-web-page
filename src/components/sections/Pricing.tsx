import { Check, Gift, Sparkles } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { site } from "@/lib/site";

export function Pricing({ t, getApp }: { t: Dictionary["pricing"]; getApp: string }) {
  const href = site.launched ? site.playStoreUrl : "#join";
  return (
    <section id="pricing" className="relative py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.eyebrow} titleA={t.titleA} titleB={t.titleB} align="center" />
        <Reveal className="mt-8 flex justify-center">
          <p className="flex max-w-2xl items-center gap-2 rounded-2xl border border-mint/30 bg-mint/10 px-4 py-2 text-sm text-mint sm:rounded-full">
            <Gift className="size-4 shrink-0" aria-hidden />
            {t.trial}
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
          {t.plans.map((p, i) => {
            const hot = p.key === "ai";
            return (
              <Reveal key={p.key} delay={i * 0.08}>
                <div
                  className={`relative flex h-full flex-col rounded-[28px] p-7 ${
                    hot ? "ring-gradient bg-[linear-gradient(165deg,rgba(79,184,255,0.12),rgba(155,140,255,0.08)_45%,rgba(255,169,77,0.08))] shadow-[0_30px_80px_-30px_rgba(79,184,255,0.45)]" : "card"
                  }`}
                >
                  {hot && (
                    <span className="absolute -top-3 start-7 flex items-center gap-1 rounded-full bg-gradient-to-r from-sky to-violet px-3 py-1 text-xs font-semibold text-ink">
                      <Sparkles className="size-3" aria-hidden />
                      {t.popular}
                    </span>
                  )}
                  <p className="font-display text-xl font-medium">{p.name}</p>
                  <p className="mt-1 text-sm text-muted">{p.desc}</p>
                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-5xl font-semibold tracking-tight">{p.price}</span>
                    <span className="text-sm text-faint">{p.cadence}</span>
                  </p>
                  {"yearly" in p && <p className="mt-2 text-sm font-medium text-mint">{p.yearly}</p>}
                  <ul className="mt-6 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${hot ? "bg-sky/20 text-sky" : "bg-tint/[0.06] text-muted"}`}>
                          <Check className="size-3" aria-hidden />
                        </span>
                        <span className="text-text/90">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a href={href} className={`mt-8 ${hot ? "btn-primary" : "btn-ghost"}`}>
                    {site.launched ? getApp : t.cta}
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-6 text-center text-xs text-faint">{t.note}</p>
      </div>
    </section>
  );
}
