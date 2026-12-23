import { Header } from "@/components/Header";
import { FloatingNav } from "@/components/FloatingNav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Story } from "@/components/sections/Story";
import { AuraSection } from "@/components/sections/Aura";
import { Crew } from "@/components/sections/Crew";
import { Features } from "@/components/sections/Features";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { Join } from "@/components/sections/Join";
import { WaitlistProvider } from "@/components/waitlist/WaitlistProvider";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { site } from "@/lib/site";

export default async function Home() {
  const locale = await getLocale();
  const t = await getDictionary(locale);

  return (
    <WaitlistProvider locale={locale}>
      <Header t={t} locale={locale} />
      <main id="main">
        <Hero t={t} />
        <Marquee items={t.marquee} />
        <Story t={t.story} phone={t.phone} />
        <Crew t={t.crew} />
        <AuraSection t={t.aura} />
        <Features t={t.features} crew={t.crew.members} />
        <Pricing t={t.pricing} getApp={t.nav.getApp} />
        <Faq t={t.faq} />
        <Join t={t} locale={locale} />
      </main>
      <Footer t={t} locale={locale} />
      <FloatingNav
        links={[
          { id: "how", label: t.nav.coach },
          { id: "crew", label: t.nav.crew },
          { id: "aura", label: t.nav.aura },
          { id: "features", label: t.nav.features },
          { id: "pricing", label: t.nav.pricing },
          { id: "faq", label: t.nav.faq },
        ]}
        cta={site.launched ? t.nav.getApp : t.nav.join}
        ctaHref={site.launched ? site.playStoreUrl : "#join"}
      />
    </WaitlistProvider>
  );
}
