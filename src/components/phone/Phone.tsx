"use client";

import { motion, type MotionValue } from "motion/react";
import type { ReactNode } from "react";

/**
 * A phone built from stacked CSS layers, so it has real depth when it turns.
 * Pass motion values to drive the rotation from scroll or the pointer.
 */
export function Phone({
  children,
  rotateX,
  rotateY,
  className = "",
  width = "w-[270px] sm:w-[300px]",
}: {
  children: ReactNode;
  rotateX?: MotionValue<number> | number;
  rotateY?: MotionValue<number> | number;
  className?: string;
  /** Tailwind width classes; height follows from the 9:19 aspect ratio. */
  width?: string;
}) {
  const depth = 7;
  return (
    <div className={`theme-dark [perspective:1800px] ${className}`}>
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`relative mx-auto aspect-[9/19] ${width}`}
      >
        {/* Edge layers give the body thickness. */}
        {Array.from({ length: depth }, (_, i) => (
          <div
            key={i}
            aria-hidden
            className="absolute inset-0 rounded-[46px] border border-tint/10"
            style={{
              transform: `translateZ(${-(i + 1) * 2.2}px)`,
              background: i === depth - 1 ? "linear-gradient(160deg,#30384f,#0b0e16)" : "#1b2131",
            }}
          />
        ))}
        {/* Front */}
        <div
          className="absolute inset-0 rounded-[46px] bg-[#0a0d15] p-[9px] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.12)_inset]"
          style={{ transform: "translateZ(0.5px)" }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[38px] bg-[#0B0F1A]">
            <div className="absolute left-1/2 top-2.5 z-30 h-[26px] w-[90px] -translate-x-1/2 rounded-full bg-black" aria-hidden />
            <div className="flex h-7 items-center justify-between px-7 pt-2 text-[10px] font-semibold text-text/80" dir="ltr" aria-hidden>
              <span>9:41</span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-3.5 rounded-[2px] border border-text/60" />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 top-9">{children}</div>
            {/* Glass reflection */}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.08)_0%,transparent_35%,transparent_70%,rgba(255,255,255,0.04)_100%)]" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
