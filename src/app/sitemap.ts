import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1 },
    { path: "/privacy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
    { path: "/delete-account", priority: 0.3 },
  ];
  return pages.flatMap(({ path, priority }) =>
    locales.map((l) => ({
      url: `${site.url}/${l}${path}`,
      changeFrequency: "weekly" as const,
      priority,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${site.url}/${x}${path}`])) },
    })),
  );
}
