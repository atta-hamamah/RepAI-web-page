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
  /** Convex HTTP actions host, e.g. https://<deployment>.convex.site */
  convexSiteUrl: (process.env.NEXT_PUBLIC_CONVEX_SITE_URL ?? "").replace(/\/$/, ""),
  /** Hide the "join N lifters" counter until the list is at least this long. */
  minCountToShow: 100,
  legalUpdated: "2026-11-28",
};
