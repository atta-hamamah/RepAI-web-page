import { Lock, MessageCircle, Star } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { TiltCard } from "../ui/TiltCard";
import type { Dictionary } from "@/i18n/dictionaries/en";

type C = Dictionary["crew"];

/** Each character's look and unlock points, as in the app (gym-log: src/companions/roster.ts). */
const STYLE: Record<string, { emoji: string; accent: string; unlockAt: number }> = {
  repai: { emoji: "✨", accent: "#4FB8FF", unlockAt: 0 },
  chad: { emoji: "🔥", accent: "#FF8A3D", unlockAt: 10 },
  maya: { emoji: "🌿", accent: "#3DD68C", unlockAt: 80 },
  kevin: { emoji: "🛋️", accent: "#9B8CFF", unlockAt: 200 },
  frank: { emoji: "🧔", accent: "#FFC24A", unlockAt: 450 },
  zara: { emoji: "⚡", accent: "#FF5C7A", unlockAt: 900 },
};

function Avatar({ k, size = 56 }: { k: string; size?: number }) {
  const s = STYLE[k];
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full border-2"
      style={{ width: size, height: size, borderColor: s.accent, background: `${s.accent}22`, fontSize: size * 0.46 }}
      aria-hidden
    >
      {s.emoji}
    </span>
  );
}

export function Crew({ t }: { t: C }) {
  return (
    <section id="crew" className="relative overflow-hidden py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 h-[600px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(61,214,140,0.10),transparent)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.eyebrow} titleA={t.titleA} titleB={t.titleB} body={t.body} align="center" />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.members.map((m, i) => {
            const s = STYLE[m.key];
            return (
              <Reveal key={m.key} delay={i * 0.05}>
                <TiltCard className="h-full rounded-[28px]" max={6}>
                  <div className="card relative flex h-full flex-col overflow-hidden p-6">
                    <div aria-hidden className="absolute -end-16 -top-16 size-44 rounded-full blur-3xl" style={{ background: `${s.accent}30` }} />
                    <div className="relative flex items-center gap-4">
                      <Avatar k={m.key} />
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-medium">{m.name}</h3>
                        <p className="text-sm" style={{ color: s.accent }}>{m.vibe}</p>
                      </div>
                    </div>
                    <p className="relative mt-4 text-sm leading-relaxed text-muted">{m.bio}</p>
                    <div className="relative mt-4 rounded-2xl rounded-ss-md border border-line bg-surface-2/80 px-4 py-3 text-sm leading-snug">
                      “{m.quote}”
                    </div>
                    <p className="relative mt-auto flex items-center gap-1.5 pt-5 text-xs text-faint">
                      {s.unlockAt === 0 ? (
                        <>
                          <Star className="size-3.5" style={{ color: s.accent }} aria-hidden />
                          {t.unlocked}
                        </>
                      ) : (
                        <>
                          <Lock className="size-3.5" aria-hidden />
                          <span dir="auto">{t.unlockAt.replace("{points}", String(s.unlockAt))}</span>
                        </>
                      )}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        {/* They text you, and talk about each other */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-2">
          <Reveal>
            <h3 className="font-display text-2xl font-medium text-balance">{t.textsTitle}</h3>
            <p className="mt-3 max-w-xl leading-relaxed text-muted text-pretty">{t.textsBody}</p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted">
              <Star className="size-4 text-gold" aria-hidden />
              {t.points}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex flex-col gap-2.5">
              {t.texts.map((m, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-surface-2/90 p-3 shadow-lg"
                  style={{ marginInlineStart: `${(i % 2) * 24}px` }}
                >
                  <Avatar k={m.key} size={34} />
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-xs font-semibold">
                      {t.members.find((x) => x.key === m.key)?.name}
                      <MessageCircle className="size-3 text-faint" aria-hidden />
                    </p>
                    <p className="mt-0.5 text-sm leading-snug text-muted">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
