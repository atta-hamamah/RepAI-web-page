"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function HelloCycler({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % words.length), 1600);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <div className="relative grid h-full place-items-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: 40, opacity: 0, rotateX: -60 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          exit={{ y: -40, opacity: 0, rotateX: 60 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-gradient-brand font-display text-5xl font-semibold"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export function ProgressChart() {
  const series = [
    { pts: [30, 34, 33, 40, 44, 43, 50, 55, 54, 62, 66, 72], color: "#4FB8FF" },
    { pts: [20, 22, 26, 25, 30, 33, 32, 37, 40, 41, 46, 50], color: "#9B8CFF" },
  ];
  const w = 520;
  const h = 150;
  const toPath = (pts: number[]) =>
    pts.map((p, i) => `${i === 0 ? "M" : "L"} ${(i / (pts.length - 1)) * w},${h - (p / 80) * h}`).join(" ");
  const last = series[0].pts[series[0].pts.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h + 10}`} className="h-full w-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="pc-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#4FB8FF" stopOpacity="0.3" />
          <stop offset="1" stopColor="#4FB8FF" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((y) => (
        <line key={y} x1="0" x2={w} y1={h * y} y2={h * y} stroke="rgba(255,255,255,0.06)" strokeDasharray="4 6" />
      ))}
      <motion.path
        d={`${toPath(series[0].pts)} L ${w},${h} L 0,${h} Z`}
        fill="url(#pc-fill)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8, duration: 0.8 }}
      />
      {series.map((s, i) => (
        <motion.path
          key={i}
          d={toPath(s.pts)}
          fill="none"
          stroke={s.color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: i * 0.25, ease: "easeInOut" }}
        />
      ))}
      <motion.g initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.6 }}>
        <circle cx={w} cy={h - (last / 80) * h} r="6" fill="#4FB8FF" />
        <circle cx={w} cy={h - (last / 80) * h} r="12" fill="#4FB8FF" opacity="0.25" />
      </motion.g>
    </svg>
  );
}
