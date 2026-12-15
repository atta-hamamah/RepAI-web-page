"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { localeNames, locales, type Locale } from "@/i18n/config";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  const hrefFor = (l: Locale) => {
    const rest = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "");
    const search = typeof window !== "undefined" ? window.location.search : "";
    return `/${l}${rest}${search}`;
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        className="flex items-center gap-1.5 rounded-full border border-line bg-tint/[0.04] px-3 py-2 text-sm text-muted backdrop-blur transition hover:text-text"
      >
        <Globe className="size-4" aria-hidden />
        <span>{localeNames[locale]}</span>
        <ChevronDown className={`size-3.5 transition ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className="absolute end-0 z-50 mt-2 max-h-[70vh] w-44 overflow-y-auto rounded-2xl border border-line-strong bg-surface-2/95 p-1.5 shadow-2xl backdrop-blur-xl"
        >
          {locales.map((l) => (
            <li key={l} role="option" aria-selected={l === locale}>
              <a
                href={hrefFor(l)}
                hrefLang={l}
                lang={l}
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm transition hover:bg-tint/[0.06] ${
                  l === locale ? "text-text" : "text-muted"
                }`}
              >
                {localeNames[l]}
                {l === locale && <Check className="size-4 text-sky" aria-hidden />}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
