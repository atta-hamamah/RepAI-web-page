/**
 * Site-wide settings. Edit these before launch.
 */
export const site = {
  name: "RepAI",
  /** Public URL of this site, used for canonical links, sitemap and share links. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://repai.shop").replace(/\/$/, ""),
  /** Where privacy, support and deletion requests go. Make sure this inbox exists. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "support@repai.shop",
  /** Developer name shown on the legal pages and the delete-account page. */
  developer: "RepAI",
  /** Google Play listing. Only linked once `launched` is true. */
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.gymlog.tracker",
  /** Flip to true on launch day: waitlist CTAs turn into "Get it on Google Play". */
  launched: process.env.NEXT_PUBLIC_LAUNCHED === "true",
  /** Flip to true once pre-registration is open in Play Console: the waitlist card offers it, and /g goes to Play. */
  preregistration: process.env.NEXT_PUBLIC_PREREGISTRATION === "true",
  /** Convex HTTP actions host, e.g. https://<deployment>.convex.site */
  convexSiteUrl: (process.env.NEXT_PUBLIC_CONVEX_SITE_URL ?? "").replace(/\/$/, ""),
  /** Hide the "join N lifters" counter until the list is at least this long. */
  minCountToShow: 100,
  legalUpdated: "2026-12-19",
};

/** Only letters, digits, - and _, so a source tag is safe in URLs and reports. */
export function cleanSource(raw: string | null | undefined, fallback = "link"): string {
  return (raw ?? "").replace(/[^\w-]/g, "").slice(0, 40) || fallback;
}

/**
 * The Google Play listing, tagged with where the visitor came from. Google Play hands the
 * tag to the app on install, so the app's statistics show which link brought each user.
 */
export function playUrl(source: string, medium = "web"): string {
  const referrer = new URLSearchParams({ utm_source: cleanSource(source), utm_medium: medium }).toString();
  return `${site.playStoreUrl}&referrer=${encodeURIComponent(referrer)}`;
}
