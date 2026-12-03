import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, IBM_Plex_Sans_Arabic, Noto_Sans_Devanagari } from "next/font/google";
import "../globals.css";
import { dirOf, locales, ogLocale } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { site } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-display-latin", display: "swap" });
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva", display: "swap", preload: false });

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    applicationName: "RepAI",
    keywords: ["gym log", "workout tracker", "AI coach", "AI personal trainer", "strength training", "PR tracker", "RepAI"],
    alternates: {
      canonical: `/${locale}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}`])), "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      siteName: "RepAI",
      title: t.meta.title,
      description: t.meta.description,
      url: `/${locale}`,
      locale: ogLocale[locale],
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#07090f" },
  ],
  colorScheme: "dark light",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "RepAI: AI Gym Log & Tracker",
    operatingSystem: "Android",
    applicationCategory: "HealthApplication",
    description: t.meta.description,
    url: `${site.url}/${locale}`,
    image: `${site.url}/images/repai-icon.png`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <html
      lang={locale}
      dir={dirOf(locale)}
      className={`${inter.variable} ${interTight.variable} ${arabic.variable} ${deva.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Sets data-theme before first paint (see lib/theme.ts). */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-sky focus:px-4 focus:py-2 focus:text-ink"
        >
          {t.nav.skip}
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
