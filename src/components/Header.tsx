import { Logo } from "./ui/Logo";
import { LanguageSwitcher } from "./ui/LanguageSwitcher";
import { ThemeToggle } from "./ui/ThemeToggle";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import { site } from "@/lib/site";

export function Header({ t, locale, home = true }: { t: Dictionary; locale: Locale; home?: boolean }) {
  const base = home ? "" : `/${locale}`;
  const links = [
    { href: `${base}#how`, label: t.nav.coach },
    { href: `${base}#crew`, label: t.nav.crew },
    { href: `${base}#aura`, label: t.nav.aura },
    { href: `${base}#features`, label: t.nav.features },
    { href: `${base}#pricing`, label: t.nav.pricing },
    { href: `${base}#faq`, label: t.nav.faq },
  ];
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <a href={`/${locale}`} aria-label="RepAI">
          <Logo />
        </a>
        <nav className="hidden items-center gap-1 rounded-full border border-line bg-tint/[0.03] p-1 backdrop-blur md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-sm text-muted transition hover:bg-tint/[0.06] hover:text-text">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle toLight={t.nav.toLight} toDark={t.nav.toDark} />
          <LanguageSwitcher locale={locale} label={t.nav.language} />
          <a
            href={site.launched ? site.playStoreUrl : `${base}#join`}
            className="btn-primary hidden !px-4 !py-2 text-sm sm:inline-flex"
          >
            {site.launched ? t.nav.getApp : t.nav.join}
          </a>
        </div>
      </div>
    </header>
  );
}
