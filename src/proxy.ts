import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales, type Locale } from "./i18n/config";
import { cleanSource, playUrl, site } from "./lib/site";

/** Picks the best supported locale from the Accept-Language header. */
function preferredLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language") ?? "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .filter((x) => x.lang && !Number.isNaN(x.q))
    .sort((a, b) => b.q - a.q);
  for (const { lang } of ranked) {
    if ((locales as readonly string[]).includes(lang)) return lang as Locale;
  }
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // The short link for bios, videos and creators: repai.shop/g/tiktok (or /g?s=tiktok).
  // Once Google Play takes sign-ups it opens the listing, tagged with the source;
  // before that it opens the waitlist, which saves the source with the sign-up.
  if (pathname === "/g" || pathname.startsWith("/g/")) {
    const params = request.nextUrl.searchParams;
    const source = cleanSource(pathname.slice(3) || params.get("s") || params.get("utm_source"));
    if (site.launched || site.preregistration) return NextResponse.redirect(playUrl(source, "shortlink"));
    const url = request.nextUrl.clone();
    url.pathname = `/${preferredLocale(request)}`;
    url.search = "";
    url.searchParams.set("utm_source", source);
    const ref = params.get("ref");
    if (ref) url.searchParams.set("ref", ref);
    return NextResponse.redirect(url);
  }

  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  // Keeps ?ref=CODE and utm_* query params on the redirect.
  request.nextUrl.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (icons, images, robots.txt, sitemap.xml).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
