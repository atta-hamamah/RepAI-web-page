"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { BadgeCheck, Flame, RefreshCw, Share, Sofa, Sparkles } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { TiltCard } from "../ui/TiltCard";
import type { Dictionary } from "@/i18n/dictionaries/en";

const STYLE = {
  repai: { bg: "linear-gradient(160deg,#0f2d55 0%,#1a1f4d 55%,#2b1c63 100%)", accent: "#4FB8FF", Icon: Sparkles },
  chad: { bg: "linear-gradient(160deg,#4a1606 0%,#7c2508 55%,#3a0c05 100%)", accent: "#FF8A3D", Icon: Flame },
  kevin: { bg: "linear-gradient(160deg,#1e1a44 0%,#1a2f3a 55%,#122a24 100%)", accent: "#3DD68C", Icon: Sofa },
} as const;

type Aura = Dictionary["aura"];

export function AuraSection({ t }: { t: Aura }) {
  const [sel, setSel] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20%" });
  const n = t.modes.length;

  useEffect(() => {
    if (!auto || !inView) return;
    const id = setInterval(() => setSel((s) => (s + 1) % n), 4500);
    return () => clearInterval(id);
  }, [auto, inView, n]);

  const choose = (i: number) => {
    setAuto(false);
    setSel(i);
  };

  return (
    <section id="aura" className="relative overflow-hidden py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-[600px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(155,140,255,0.12),transparent)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.eyebrow} titleA={t.titleA} titleB={t.titleB} body={t.body} align="center" />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {t.modes.map((m, i) => {
            const S = STYLE[m.key as keyof typeof STYLE];
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => choose(i)}
                aria-pressed={sel === i}
                className={`flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm transition ${
                  sel === i ? "border-line-strong bg-tint/[0.08] text-text" : "border-line text-muted hover:text-text"
                }`}
              >
                <S.Icon className="size-4" style={{ color: S.accent }} aria-hidden />
                <span className="font-medium">{m.name}</span>
                <span className="text-faint">· {m.vibe}</span>
              </button>
            );
          })}
        </div>

        <div ref={ref} className="relative mt-14 h-[560px] [perspective:1800px] sm:h-[600px]">
          {t.modes.map((m, i) => {
            let off = i - sel;
            if (off > n / 2) off -= n;
            if (off < -n / 2) off += n;
            const abs = Math.abs(off);
            return (
              <motion.div
                key={m.key}
                className="absolute left-1/2 top-0 w-[290px] -ms-[145px] sm:w-[320px] sm:-ms-[160px]"
                style={{ zIndex: 10 - abs, transformStyle: "preserve-3d" }}
                animate={{
                  x: `${off * 78}%`,
                  rotateY: off * -28,
                  z: abs * -220,
                  scale: 1 - abs * 0.06,
                  opacity: 1 - abs * 0.4,
                }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
                onClick={() => choose(i)}
              >
                {abs === 0 ? (
                  <TiltCard className="rounded-[30px]" max={8}>
                    <AuraCard mode={m} t={t} active />
                  </TiltCard>
                ) : (
                  <button type="button" className="block w-full cursor-pointer text-start" aria-label={m.name}>
                    <AuraCard mode={m} t={t} />
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-2 flex justify-center gap-3">
          <span className="btn-warm cursor-default">
            <Share className="size-4" aria-hidden />
            {t.share}
          </span>
          <button type="button" onClick={() => choose((sel + 1) % n)} className="btn-ghost">
            <RefreshCw className="size-4" aria-hidden />
            {t.another}
          </button>
        </div>
      </div>
    </section>
  );
}

function AuraCard({ mode, t, active = false }: { mode: Aura["modes"][number]; t: Aura; active?: boolean }) {
  const S = STYLE[mode.key as keyof typeof STYLE];
  return (
    <div className="relative">
      {active && (
        <div
          aria-hidden
          className="absolute -inset-[2px] rounded-[32px] opacity-90 blur-[2px]"
          style={{ background: `conic-gradient(from var(--aura-angle), ${S.accent}, #9B8CFF, #FFA94D, ${S.accent})`, animation: "aura-spin 5s linear infinite" }}
        />
      )}
      <div
        className="theme-dark relative flex aspect-[9/15] flex-col overflow-hidden rounded-[30px] border border-white/10 p-6 text-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]"
        style={{ background: S.bg }}
      >
        <div aria-hidden className="noise absolute inset-0" />
        <div aria-hidden className="absolute -top-24 -end-24 size-64 rounded-full blur-3xl" style={{ background: `${S.accent}55` }} />

        <div className="relative flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">{t.todays}</p>
          <span className="flex items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-1 text-xs backdrop-blur">
            <S.Icon className="size-3.5" style={{ color: S.accent }} aria-hidden />
            {mode.name}
          </span>
        </div>

        <div className="relative mt-8">
          <p className="font-display text-[34px] font-bold leading-[1.02] tracking-tight text-balance">{mode.title}</p>
          <p className="mt-4 inline-block rounded-full px-3 py-1.5 text-xs font-medium" style={{ background: `${S.accent}26`, color: S.accent }}>
            {mode.comparison}
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-white/85">“{mode.text}”</p>
        </div>

        <div className="relative mt-auto">
          <div className="grid grid-cols-3 gap-2 rounded-2xl bg-black/25 p-3 backdrop-blur">
            {(["volume", "sets", "time"] as const).map((k) => (
              <div key={k}>
                <p className="text-[10px] uppercase tracking-wider text-white/55">{t.stats[k]}</p>
                <p className="text-sm font-semibold tabular-nums" dir="ltr">
                  {t.statValues[k]}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-white/60">
            <BadgeCheck className="size-3.5" style={{ color: S.accent }} aria-hidden />
            {t.verified}
          </p>
        </div>
      </div>
    </div>
  );
}
