"use client";

import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { Bot, CalendarCheck, Check, Dumbbell, Trophy } from "lucide-react";
import { Phone } from "../phone/Phone";
import { ChatScreen, LogScreen, PlanScreen, PrScreen } from "../phone/Screens";
import { Reveal } from "../ui/Reveal";
import type { Dictionary } from "@/i18n/dictionaries/en";

const ICONS = [Dumbbell, Bot, CalendarCheck, Trophy];
// Theme colors, so they darken in light mode for contrast.
const ACCENTS = ["var(--mint)", "var(--sky)", "var(--violet)", "var(--amber)"];
const alpha = (color: string, pct: number) => `color-mix(in srgb, ${color} ${pct}%, transparent)`;

export function Story({ t, phone }: { t: Dictionary["story"]; phone: Dictionary["phone"] }) {
  const steps = t.steps;
  const n = steps.length;
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n)))));

  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const rotateY = useTransform(smooth, [0, 1], [-24, 24]);
  const rotateX = useTransform(smooth, [0, 0.5, 1], [10, -2, 10]);
  const railFill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const screens: ReactNode[] = [
    <LogScreen key="log" t={phone.log} />,
    <ChatScreen key="chat" t={phone.chat} />,
    <PlanScreen key="plan" t={phone.plan} />,
    <PrScreen key="pr" t={phone.pr} />,
  ];
  const chips: [string, string][] = [
    ["82.5 kg × 5", "RPE 8"],
    [phone.chat.status, "trends.analyze ✓"],
    [phone.plan.week, phone.plan.exercises],
    [phone.pr.up, phone.pr.e1rm],
  ];

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (span * (i + 0.5)) / n, behavior: "smooth" });
  };

  return (
    <section id="how" className="relative scroll-mt-10">
      <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-8">
        <Reveal>
          <p className="eyebrow">{t.eyebrow}</p>
        </Reveal>
      </div>

      {/* Desktop: pinned phone, text swaps as you scroll */}
      <div ref={ref} className="relative hidden lg:block" style={{ height: `${n * 85}vh` }}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-2 items-center gap-16 px-8">
            <div>
              <div className="mb-10 flex items-center gap-2">
                {steps.map((s, i) => {
                  const Icon = ICONS[i];
                  return (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => jump(i)}
                      className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition ${
                        active === i ? "border-line-strong bg-tint/[0.07] text-text" : "border-transparent text-faint hover:text-muted"
                      }`}
                    >
                      <Icon className="size-4" style={{ color: active === i ? ACCENTS[i] : undefined }} aria-hidden />
                      {s.eyebrow}
                    </button>
                  );
                })}
              </div>
              <div className="relative min-h-[380px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <StepText step={steps[active]} accent={ACCENTS[active]} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-8 h-px w-full max-w-md overflow-hidden bg-line">
                <motion.div className="h-full bg-gradient-to-r from-sky via-violet to-amber" style={{ width: railFill }} />
              </div>
            </div>

            <div className="relative flex justify-center">
              <div
                aria-hidden
                className="absolute top-1/2 left-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                style={{ background: `radial-gradient(closest-side, ${alpha(ACCENTS[active], 25)}, transparent)` }}
              />
              <Phone rotateX={rotateX} rotateY={rotateY} width="w-[min(300px,calc((100vh-170px)*9/19))]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    className="h-full"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.35 }}
                  >
                    {screens[active]}
                  </motion.div>
                </AnimatePresence>
              </Phone>
              <AnimatePresence mode="wait">
                <motion.div key={active} className="pointer-events-none absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <FloatChip className="top-[18%] -start-2 xl:start-6" delay={0.15} accent={ACCENTS[active]}>
                    {chips[active][0]}
                  </FloatChip>
                  <FloatChip className="bottom-[20%] -end-2 xl:end-6" delay={0.3} accent={ACCENTS[active]}>
                    {chips[active][1]}
                  </FloatChip>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: one block per step */}
      <div className="space-y-24 px-5 pt-10 pb-10 lg:hidden">
        {steps.map((s, i) => (
          <div key={s.key}>
            <Reveal>
              <StepText step={s} accent={ACCENTS[i]} />
            </Reveal>
            <Reveal delay={0.1} className="relative mt-10">
              <div aria-hidden className="absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" style={{ background: `radial-gradient(closest-side, ${alpha(ACCENTS[i], 25)}, transparent)` }} />
              <Phone rotateY={-10} rotateX={6}>{screens[i]}</Phone>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

function StepText({ step, accent }: { step: Dictionary["story"]["steps"][number]; accent: string }) {
  return (
    <div>
      <p className="mb-4 text-sm font-medium" style={{ color: accent }}>
        {step.eyebrow}
      </p>
      <h3 className="font-display text-4xl font-light leading-[1.05] tracking-tight text-balance sm:text-5xl">
        <span className="block font-normal">{step.titleA}</span>
        <span className="text-gradient-soft block">{step.titleB}</span>
      </h3>
      <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{step.body}</p>
      <ul className="mt-6 grid max-w-lg gap-2.5 sm:grid-cols-2">
        {step.bullets.map((b) => (
          <li key={b} className="flex items-center gap-2.5 text-sm text-text/90">
            <span className="grid size-5 shrink-0 place-items-center rounded-full" style={{ background: alpha(accent, 14), color: accent }}>
              <Check className="size-3" aria-hidden />
            </span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FloatChip({ children, className, delay, accent }: { children: ReactNode; className: string; delay: number; accent: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 220, damping: 18 }}
      className={`absolute ${className}`}
    >
      <div className="animate-float rounded-2xl border border-line-strong bg-surface-2/80 px-4 py-2.5 text-sm font-medium shadow-2xl backdrop-blur-xl" dir="auto">
        <span className="me-2 inline-block size-2 rounded-full" style={{ background: accent, boxShadow: `0 0 12px ${accent}` }} />
        {children}
      </div>
    </motion.div>
  );
}
