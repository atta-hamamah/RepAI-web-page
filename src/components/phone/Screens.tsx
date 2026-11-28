"use client";

import { motion } from "motion/react";
import { Bot, Check, ChevronLeft, Clock, Dumbbell, Flame, Link2, Send, Timer, TrendingUp, Trophy } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";

type PhoneCopy = Dictionary["phone"];

/** Screens styled after the app's dark theme (navy surfaces, sky primary, amber highlights). */

export function LogScreen({ t }: { t: PhoneCopy["log"] }) {
  const sets = [
    { n: 1, kg: "80", reps: "8", rpe: "7", done: true },
    { n: 2, kg: "82.5", reps: "6", rpe: "8", done: true },
    { n: 3, kg: "82.5", reps: "5", rpe: "8", done: false },
  ];
  return (
    <div className="flex h-full flex-col px-4 pb-4 text-[12px]">
      <div className="flex items-center justify-between py-2">
        <ChevronLeft className="size-4 text-faint rtl:rotate-180" />
        <div className="text-center">
          <p className="text-[13px] font-semibold">{t.workout}</p>
          <p className="font-mono text-[10px] text-sky" dir="ltr">32:14</p>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-amber/15 px-2 py-1 text-[10px] font-semibold text-amber" dir="ltr">
          <Timer className="size-3" /> 1:48
        </span>
      </div>

      <div className="relative mt-1 rounded-2xl border border-line bg-surface-2 p-3 ps-4">
        <span className="absolute inset-y-3 start-1.5 w-1 rounded-full bg-violet" aria-hidden />
        <p className="flex items-center gap-1 text-[10px] font-medium text-violet">
          <Link2 className="size-3" /> {t.superset}
        </p>
        <p className="mt-1 text-[13px] font-semibold">{t.exercise}</p>
        <div className="mt-2 grid grid-cols-[28px_1fr_1fr_40px_22px] gap-1 text-[10px] text-faint">
          {t.cols.map((c) => (
            <span key={c}>{c}</span>
          ))}
          <span />
        </div>
        {sets.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.12 }}
            className={`mt-1.5 grid grid-cols-[28px_1fr_1fr_40px_22px] items-center gap-1 rounded-lg px-1 py-1.5 ${
              s.done ? "bg-mint/[0.08]" : "bg-sky/[0.08] ring-1 ring-sky/40"
            }`}
          >
            <span className="text-faint">{s.n}</span>
            <span className="font-semibold tabular-nums" dir="ltr">{s.kg}</span>
            <span className="font-semibold tabular-nums">{s.reps}</span>
            <span className={`w-fit rounded px-1 text-[10px] font-semibold ${s.rpe === "8" ? "bg-amber/20 text-amber" : "bg-mint/20 text-mint"}`}>{s.rpe}</span>
            <span className={`grid size-5 place-items-center rounded-md ${s.done ? "bg-mint text-ink" : "border border-sky/60 text-sky"}`}>
              <Check className="size-3" />
            </span>
          </motion.div>
        ))}
        <p className="mt-2 text-center text-[11px] text-sky">{t.addSet}</p>
      </div>

      <div className="relative mt-2.5 rounded-2xl border border-line bg-surface-2 p-3 ps-4">
        <span className="absolute inset-y-3 start-1.5 w-1 rounded-full bg-violet" aria-hidden />
        <p className="text-[13px] font-semibold">{t.exercise2}</p>
        <p className="mt-1 text-[11px] text-faint" dir="ltr">3 × 10 · 30 kg</p>
      </div>

      <div className="mt-auto flex items-center gap-2">
        <div className="flex flex-1 items-center gap-2 rounded-2xl bg-amber/10 px-3 py-2.5">
          <div className="relative size-8">
            <svg viewBox="0 0 36 36" className="size-8 -rotate-90">
              <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,169,77,0.2)" strokeWidth="3.5" />
              <circle cx="18" cy="18" r="15" fill="none" stroke="#FFA94D" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="94" strokeDashoffset="36" />
            </svg>
          </div>
          <div>
            <p className="text-[10px] text-amber/80">{t.rest}</p>
            <p className="font-mono text-[13px] font-semibold text-amber" dir="ltr">1:48</p>
          </div>
        </div>
        <span className="rounded-2xl bg-sky px-4 py-3 text-[12px] font-semibold text-ink">{t.finish}</span>
      </div>
    </div>
  );
}

export function ChatScreen({ t }: { t: PhoneCopy["chat"] }) {
  return (
    <div className="flex h-full flex-col px-3.5 pb-3.5 text-[12px]">
      <div className="flex items-center gap-2.5 border-b border-line py-2.5">
        <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-sky to-violet text-ink">
          <Bot className="size-4" />
        </span>
        <div>
          <p className="text-[13px] font-semibold">{t.coach}</p>
          <p className="flex items-center gap-1 text-[10px] text-mint">
            <span className="size-1.5 rounded-full bg-mint" />
            {t.status}
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 overflow-hidden py-3">
        <Bubble me delay={0.1}>{t.user}</Bubble>
        <Bubble delay={0.5}>
          {t.reply}
          <span className="mt-2 flex gap-1.5" dir="ltr">
            {["80×5", "80×5", "80×4"].map((s, i) => (
              <span key={i} className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${i === 2 ? "bg-rose/15 text-rose" : "bg-white/[0.06] text-muted"}`}>
                {s}
              </span>
            ))}
          </span>
        </Bubble>
        <Bubble me delay={1.1}>{t.user2}</Bubble>
        <Bubble delay={1.5}>{t.reply2}</Bubble>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-line bg-surface-2 py-1.5 pe-1.5 ps-4">
        <span className="flex-1 text-[11px] text-faint">{t.placeholder}</span>
        <span className="grid size-7 place-items-center rounded-full bg-sky text-ink">
          <Send className="size-3.5 rtl:-scale-x-100" />
        </span>
      </div>
    </div>
  );
}

function Bubble({ children, me = false, delay = 0 }: { children: React.ReactNode; me?: boolean; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.35 }}
      className={`max-w-[85%] rounded-2xl px-3 py-2 leading-snug ${
        me ? "self-end rounded-ee-md bg-sky text-ink" : "self-start rounded-es-md border border-line bg-surface-2 text-text"
      }`}
    >
      {children}
    </motion.div>
  );
}

export function PlanScreen({ t }: { t: PhoneCopy["plan"] }) {
  return (
    <div className="flex h-full flex-col px-4 pb-4 text-[12px]">
      <div className="py-2">
        <p className="text-[10px] uppercase tracking-wider text-violet">{t.week}</p>
        <p className="text-[18px] font-semibold">{t.title}</p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div initial={{ width: 0 }} animate={{ width: "33%" }} transition={{ duration: 0.8 }} className="h-full rounded-full bg-gradient-to-r from-sky to-violet" />
        </div>
      </div>
      <div className="mt-2 flex flex-col gap-1.5">
        {t.days.map((d, i) => {
          const rest = i === 2 || i >= 5;
          const today = i === 3;
          return (
            <motion.div
              key={d}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 ${
                today ? "bg-gradient-to-r from-sky/20 to-violet/15 ring-1 ring-sky/40" : rest ? "bg-white/[0.02]" : "bg-surface-2"
              }`}
            >
              <span className={`w-8 text-[10px] font-medium ${today ? "text-sky" : "text-faint"}`}>{d}</span>
              <span className={`flex-1 font-medium ${rest ? "text-faint" : ""}`}>{t.sessions[i]}</span>
              {i < 3 && !rest && <Check className="size-3.5 text-mint" />}
              {today && <span className="rounded-full bg-sky px-2 py-0.5 text-[9px] font-semibold text-ink">{t.today}</span>}
              {!rest && !today && i > 3 && <Dumbbell className="size-3.5 text-faint" />}
            </motion.div>
          );
        })}
      </div>
      <div className="mt-auto rounded-2xl border border-line bg-surface-2 p-3">
        <p className="flex items-center gap-1.5 text-[11px] text-faint">
          <Clock className="size-3" /> {t.exercises}
        </p>
        <div className="mt-2 flex gap-1" dir="ltr">
          {[0.5, 0.65, 0.6, 0.8, 0.75, 0.95].map((h, i) => (
            <div key={i} className="flex h-10 flex-1 items-end">
              <motion.div initial={{ height: 0 }} animate={{ height: `${h * 100}%` }} transition={{ delay: 0.4 + i * 0.06 }} className="w-full rounded-sm bg-gradient-to-t from-violet/60 to-sky" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PrScreen({ t }: { t: PhoneCopy["pr"] }) {
  const points = [52, 50, 54, 58, 57, 62, 64, 63, 68, 72, 74, 82];
  const max = 90;
  const path = points.map((p, i) => `${(i / (points.length - 1)) * 236 + 2},${max - p}`).join(" L ");
  return (
    <div className="relative flex h-full flex-col items-center overflow-hidden px-4 pb-4 text-center text-[12px]">
      <Confetti />
      <motion.div
        initial={{ scale: 0.4, rotate: -20, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
        className="relative mt-8 grid size-24 place-items-center rounded-[28px] bg-gradient-to-br from-gold to-orange text-ink shadow-[0_20px_60px_-10px_rgba(255,138,61,0.7)]"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-[28px] border-2 border-amber/60" />
        <Trophy className="size-11" />
      </motion.div>
      <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber">
        {t.label}
      </motion.p>
      <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="mt-1 text-[15px] text-muted">
        {t.exercise}
      </motion.p>
      <motion.p initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.55, type: "spring" }} className="mt-1 font-display text-[34px] font-bold tracking-tight" dir="ltr">
        {t.value}
      </motion.p>
      <div className="mt-2 flex gap-2">
        <span className="flex items-center gap-1 rounded-full bg-mint/15 px-2.5 py-1 text-[11px] font-semibold text-mint" dir="ltr">
          <TrendingUp className="size-3" /> {t.up}
        </span>
        <span className="flex items-center gap-1 rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-muted">
          <Flame className="size-3 text-amber" /> {t.e1rm}
        </span>
      </div>
      <div className="mt-auto w-full rounded-2xl border border-line bg-surface-2 p-3 text-start">
        <p className="text-[10px] text-faint">{t.chart}</p>
        <svg viewBox="0 0 240 92" className="mt-1 h-20 w-full">
          <defs>
            <linearGradient id="pr-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#FFA94D" stopOpacity="0.35" />
              <stop offset="1" stopColor="#FFA94D" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`M ${path} L 238,92 L 2,92 Z`} fill="url(#pr-fill)" />
          <path d={`M ${path}`} fill="none" stroke="#FFA94D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1000" style={{ animation: "draw-line 2s ease-out forwards" }} />
          <circle cx="238" cy={max - 82} r="4" fill="#FFA94D" />
        </svg>
      </div>
    </div>
  );
}

function Confetti() {
  const colors = ["#4FB8FF", "#9B8CFF", "#FFA94D", "#3DD68C", "#FFC24A"];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {Array.from({ length: 28 }, (_, i) => {
        const left = (i * 37) % 100;
        const delay = (i % 7) * 0.12;
        return (
          <motion.span
            key={i}
            className="absolute top-0 h-2.5 w-1.5 rounded-[2px]"
            style={{ left: `${left}%`, background: colors[i % colors.length] }}
            initial={{ y: -20, opacity: 0, rotate: 0 }}
            animate={{ y: [-20, 260 + (i % 5) * 40], opacity: [0, 1, 1, 0], rotate: (i % 2 ? 1 : -1) * 360 }}
            transition={{ duration: 2.2 + (i % 4) * 0.3, delay, repeat: Infinity, repeatDelay: 1.2, ease: "easeIn" }}
          />
        );
      })}
    </div>
  );
}
