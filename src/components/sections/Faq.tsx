import { Plus } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Faq({ t }: { t: Dictionary["faq"] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
  return (
    <section id="faq" className="relative py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="eyebrow mb-5">{t.eyebrow}</p>
          <h2 className="font-display text-4xl font-normal leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">{t.title}</h2>
        </Reveal>
        <div className="divide-y divide-line border-y border-line">
          {t.items.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.04}>
              <details className="group py-2" name="faq">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-start text-lg font-medium transition hover:text-sky [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line transition duration-300 group-open:rotate-45 group-open:border-sky/50 group-open:text-sky">
                    <Plus className="size-4" aria-hidden />
                  </span>
                </summary>
                <p className="pb-5 pe-12 leading-relaxed text-muted">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
