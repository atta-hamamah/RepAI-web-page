"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_KEY, type Theme } from "@/lib/theme";

const read = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

export function ThemeToggle({ toLight, toDark, className = "" }: { toLight: string; toDark: string; className?: string }) {
  const theme = useSyncExternalStore(subscribe, read, () => "dark" as Theme);

  // Follow the system setting until the visitor picks a theme themselves.
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: light)");
    const onSystem = () => {
      if (!localStorage.getItem(THEME_KEY)) apply(mq.matches ? "light" : "dark");
    };
    mq.addEventListener("change", onSystem);
    return () => mq.removeEventListener("change", onSystem);
  }, []);

  const next: Theme = theme === "light" ? "dark" : "light";
  const label = next === "light" ? toLight : toDark;

  return (
    <button
      type="button"
      onClick={() => {
        localStorage.setItem(THEME_KEY, next);
        apply(next);
      }}
      aria-label={label}
      title={label}
      className={`relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-tint/[0.04] text-muted backdrop-blur transition hover:text-text ${className}`}
    >
      <Sun className={`absolute size-4 transition duration-500 ${theme === "light" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"}`} aria-hidden />
      <Moon className={`absolute size-4 transition duration-500 ${theme === "dark" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-50 opacity-0"}`} aria-hidden />
    </button>
  );
}
