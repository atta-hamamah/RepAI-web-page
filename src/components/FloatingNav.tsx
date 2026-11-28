"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Logo } from "./ui/Logo";

type Link = { id: string; label: string };

/** Pill nav pinned to the bottom of the screen once the hero is scrolled past. */
export function FloatingNav({ links, cta, ctaHref }: { links: Link[]; cta: string; ctaHref: string }) {
  const [show, setShow] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const joinTop = document.getElementById("join")?.getBoundingClientRect().top ?? Infinity;
      setShow(window.scrollY > window.innerHeight * 0.9 && joinTop > window.innerHeight * 0.5);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [links]);

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3"
          aria-label="Sections"
        >
          <div className="flex items-center gap-1 rounded-full border border-line-strong bg-surface/80 p-1.5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl">
            <a href="#top" className="hidden rounded-full bg-white/[0.04] px-4 py-2 sm:block" aria-label="RepAI">
              <Logo size={22} className="[&_span]:text-base" />
            </a>
            <div className="hidden items-center lg:flex">
              {links.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  className={`relative rounded-full px-4 py-2 text-sm transition ${active === l.id ? "text-text" : "text-muted hover:text-text"}`}
                >
                  {active === l.id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/[0.08]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{l.label}</span>
                </a>
              ))}
            </div>
            <a href={ctaHref} className="btn-warm !px-5 !py-2.5 text-sm">
              {cta}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </a>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
