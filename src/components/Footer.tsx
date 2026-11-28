import { Logo } from "./ui/Logo";
import { Year } from "./ui/Year";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import { site } from "@/lib/site";

export function Footer({ t, locale }: { t: Dictionary; locale: Locale }) {
  const home = `/${locale}`;
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">{t.footer.tagline}</p>
        </div>
        <div>
          <p className="text-sm font-semibold">{t.footer.product}</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li><a className="hover:text-text" href={`${home}#how`}>{t.nav.coach}</a></li>
            <li><a className="hover:text-text" href={`${home}#aura`}>{t.nav.aura}</a></li>
            <li><a className="hover:text-text" href={`${home}#features`}>{t.nav.features}</a></li>
            <li><a className="hover:text-text" href={`${home}#pricing`}>{t.nav.pricing}</a></li>
            <li><a className="hover:text-text" href={`${home}#faq`}>{t.nav.faq}</a></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">{t.footer.legal}</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li><a className="hover:text-text" href={`${home}/privacy`}>{t.footer.privacy}</a></li>
            <li><a className="hover:text-text" href={`${home}/terms`}>{t.footer.terms}</a></li>
            <li><a className="hover:text-text" href={`${home}/delete-account`}>{t.footer.deleteAccount}</a></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">{t.footer.contact}</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li>
              <a className="hover:text-text" href={`mailto:${site.contactEmail}`} dir="ltr">
                {site.contactEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-line px-5 py-6 text-xs text-faint sm:flex-row sm:justify-between sm:px-8">
        <p>
          © <Year /> RepAI. {t.footer.rights}
        </p>
        <p>{t.footer.trademark}</p>
      </div>
    </footer>
  );
}
