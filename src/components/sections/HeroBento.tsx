"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Loader2, Sparkles, Trophy } from "lucide-react";
import { LazyParticleMorph } from "../three/Lazy";
import type { MorphShape } from "../three/ParticleMorph";
import type { Dictionary } from "@/i18n/dictionaries/en";

const TABS: MorphShape[] = ["coach", "plan", "log", "aura"];
const TAB_DOT: Record<MorphShape, string> = {
  coach: "bg-sky",
  plan: "bg-violet",
  log: "bg-mint",
  aura: "bg-amber",
};
const STEP_MS = 900;
const HOLD_MS = 3800;

type Hero = Dictionary["hero"];

export function HeroBento({ t, joinHref }: { t: Hero; joinHref: string }) {
  const [tab, setTab] = useState<MorphShape>("coach");
  const [done, setDone] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const scenario = t.scenarios[tab];
  const total = scenario.steps.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Steps tick to "done" one by one; then the next tab plays unless someone picked one.
  useEffect(() => {
    if (!inView) return;
    if (done < total) {
      const id = setTimeout(() => setDone((d) => d + 1), done === 0 ? 700 : STEP_MS);
      return () => clearTimeout(id);
    }
    if (!auto) return;
    const id = setTimeout(() => {
      setTab((cur) => TABS[(TABS.indexOf(cur) + 1) % TABS.length]);
      setDone(0);
    }, HOLD_MS);
    return () => clearTimeout(id);
  }, [done, total, auto, inView]);

  const pick = (next: MorphShape) => {
    setAuto(false);
    if (next === tab) return;
    setTab(next);
    setDone(0);
  };

  return (
    // Fixed row height on desktop so changing text (steps finishing, tab switches, longer languages) never resizes the cards.
    <div ref={root} className="mt-14 grid gap-4 lg:h-[620px] lg:grid-cols-12">
      {/* 3D card */}
      <div className="theme-dark card relative isolate min-h-[520px] overflow-hidden lg:col-span-5 lg:min-h-0">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 42%, rgba(79,184,255,0.28), transparent 70%), radial-gradient(40% 35% at 75% 70%, rgba(255,169,77,0.16), transparent 70%), linear-gradient(165deg, #0f1a33 0%, #0a0d18 55%, #150f2b 100%)",
          }}
        />
        <div aria-hidden className="noise absolute inset-0 -z-10" />

        <div role="tablist" aria-label="RepAI" className="relative z-10 m-4 flex gap-1 rounded-full border border-line bg-ink/50 p-1 backdrop-blur-md">
          {TABS.map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => pick(k)}
              className={`relative flex flex-1 items-center justify-center gap-2 rounded-full px-2 py-2 text-xs font-medium transition sm:text-sm ${
                tab === k ? "text-ink" : "text-muted hover:text-text"
              }`}
            >
              {tab === k && <motion.span layoutId="hero-tab" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <span className={`relative size-2 rounded-full ${TAB_DOT[k]}`} />
              <span className="relative">{t.tabs[k]}</span>
            </button>
          ))}
        </div>

        <LazyParticleMorph shape={tab} className="absolute inset-x-0 top-10 bottom-36 sm:bottom-40" />

        <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
              <p className="text-center font-display text-3xl font-medium tracking-tight sm:text-4xl">{scenario.label}</p>
              <div className="mt-4 rounded-2xl border border-tint/10 bg-tint/[0.07] p-3.5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs text-faint">
                  <span className="grid size-5 place-items-center rounded-full bg-tint/10 text-[10px] font-semibold text-text">{t.you.slice(0, 1)}</span>
                  {t.you}
                </div>
                <p className="mt-1.5 text-sm leading-snug text-text sm:text-[15px]">{scenario.prompt}</p>
              </div>
              <p className="mt-3 flex min-h-5 items-center gap-1.5 text-xs text-muted">
                {done >= total ? (
                  <>
                    <Sparkles className="size-3.5 text-amber" aria-hidden />
                    {scenario.summary}
                  </>
                ) : (
                  <span className="shimmer-text">
                    {done + 1} / {total} · {scenario.steps[Math.min(done, total - 1)].title}
                  </span>
                )}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Steps */}
      <div className="flex flex-col gap-2.5 lg:col-span-4 lg:min-h-0" aria-live="polite">
        {scenario.steps.map((s, i) => {
          const state = i < done ? "done" : i === done ? "working" : "waiting";
          return (
            <motion.div
              key={`${tab}-${i}`}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className={`min-h-0 flex-1 overflow-hidden rounded-[22px] border p-4 transition-[background-color,border-color,box-shadow] duration-500 ${
                state === "done"
                  ? "border-line bg-tint/[0.035]"
                  : state === "working"
                    ? "border-sky/40 bg-sky/[0.07] shadow-[0_0_40px_-12px_rgba(79,184,255,0.6)]"
                    : "border-line/60 bg-tint/[0.015]"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  {/* The tool label shares the counter's line and only fades in, so a finished step never changes height. */}
                  <p className="flex items-center gap-2 text-[11px] text-faint">
                    <span dir="ltr" className="font-mono">
                      {String(i + 1).padStart(2, "0")} <span className="opacity-60">/ {String(total).padStart(2, "0")}</span>
                    </span>
                    <span
                      aria-hidden={state !== "done"}
                      className={`flex min-w-0 items-center gap-1.5 transition-opacity duration-500 ${state === "done" ? "opacity-100" : "opacity-0"}`}
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-mint" />
                      <span className="truncate">{s.tool}</span>
                      <span dir="ltr" className="shrink-0 font-mono opacity-60">· {s.time}</span>
                    </span>
                  </p>
                  <p className={`mt-0.5 truncate font-medium ${state === "waiting" ? "text-muted" : "text-text"}`}>{s.title}</p>
                  <p className={`mt-0.5 line-clamp-2 text-sm leading-snug ${state === "waiting" ? "text-faint/70" : "text-muted"}`}>{s.detail}</p>
                </div>
                <StatusChip state={state} t={t.status} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Dashboard + CTA */}
      <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3 lg:min-h-0 lg:grid-cols-1 lg:grid-rows-[auto_1fr]">
        <WeekCard t={t.dashboard} />
        <div className="relative isolate flex flex-col justify-between overflow-hidden rounded-[28px] p-6 text-[#1d0d00]">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(145deg,#ffd27a_0%,#ffa94d_45%,#ff7a2e_100%)]" />
          <div aria-hidden className="absolute -end-10 -top-10 -z-10 size-40 rounded-full bg-white/30 blur-2xl" />
          <div>
            <p className="font-display text-2xl font-semibold leading-tight">{t.ctaCard.title}</p>
            <p className="mt-2 text-sm text-[#3d1d00]/80">{t.ctaCard.body}</p>
          </div>
          <a href={joinHref} className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#140800] px-5 py-3 text-sm font-semibold text-white transition hover:bg-black">
            {t.ctaCard.button}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}

function StatusChip({ state, t }: { state: "done" | "working" | "waiting"; t: Hero["status"] }) {
  if (state === "done")
    return (
      <span className="flex shrink-0 items-center gap-1 rounded-full border border-mint/30 bg-mint/10 px-2.5 py-1 text-xs text-mint">
        <Check className="size-3.5" aria-hidden />
        {t.done}
      </span>
    );
  if (state === "working")
    return (
      <span className="flex shrink-0 items-center gap-1 rounded-full border border-sky/30 bg-sky/10 px-2.5 py-1 text-xs text-sky">
        <Loader2 className="size-3.5 animate-spin" aria-hidden />
        {t.working}
      </span>
    );
  return <span className="shrink-0 rounded-full border border-line px-2.5 py-1 text-xs text-faint">{t.waiting}</span>;
}

function WeekCard({ t }: { t: Hero["dashboard"] }) {
  const bars = [0.55, 0, 0.8, 0.65, 0, 1, 0.4];
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">{t.title}</p>
        <span className="rounded-full bg-tint/[0.06] px-2 py-0.5 font-mono text-[11px] text-faint" dir="ltr">
          W48
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {[
          { k: t.sessions, v: "4", c: "text-sky" },
          { k: t.sets, v: "62", c: "text-violet" },
          { k: t.volume, v: "12.4t", c: "text-amber" },
          { k: t.minutes, v: "214", c: "text-mint" },
        ].map((s) => (
          <div key={s.k} className="rounded-2xl border border-line bg-tint/[0.02] p-3">
            <p className="text-[11px] text-faint">{s.k}</p>
            <p className={`font-display text-2xl font-semibold tabular-nums ${s.c}`} dir="ltr">
              {s.v}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex h-16 items-end gap-1.5" dir="ltr">
        {bars.map((h, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: `${Math.max(h, 0.06) * 48}px` }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.07, duration: 0.6, ease: "easeOut" }}
              className={`w-full rounded-md ${h === 0 ? "bg-tint/[0.06]" : i === 5 ? "bg-gradient-to-t from-orange to-gold" : "bg-gradient-to-t from-sky-deep to-sky"}`}
            />
            <span className="text-[10px] text-faint">{t.days[i]}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-amber/25 bg-amber/[0.08] p-3">
        <span className="relative grid size-9 shrink-0 place-items-center rounded-xl bg-amber/20 text-amber">
          <span className="absolute inset-0 animate-pulse-ring rounded-xl border border-amber/40" />
          <Trophy className="size-4" aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-wider text-amber">{t.prLabel}</p>
          <p className="truncate text-sm font-medium">{t.prValue}</p>
        </div>
      </div>
    </div>
  );
}
