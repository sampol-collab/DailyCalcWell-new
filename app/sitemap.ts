import type { MetadataRoute } from "next";
import { CALCULATORS, getSiteUrl } from "@/lib/constants/calculators";
import { INDEXABLE_LOCALES, localizePath } from "@/lib/i18n/config";
import { buildLanguageAlternates } from "@/lib/seo/metadata";

// Only indexable static/trust pages are included; utility/legal noindex routes
// (/terms/, /cookie-policy/, /sitemap-page/) are intentionally excluded.
// Each entry maintains its own truthful lastModified date (update only when that page changes).
export const INDEXABLE_STATIC_ROUTES: ReadonlyArray<{
  path: string;
  lastModified: string;
}> = [
  { path: "/", lastModified: "2026-11-24" },
  { path: "/everyday/", lastModified: "2026-11-24" },
  { path: "/health/", lastModified: "2026-11-24" },
  { path: "/about/", lastModified: "2026-12-03" },
  { path: "/contact/", lastModified: "2026-11-24" },
  { path: "/privacy-policy/", lastModified: "2026-11-24" },
  { path: "/disclaimer/", lastModified: "2026-11-24" },
  { path: "/editorial-policy/", lastModified: "2026-12-03" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const staticEntries: MetadataRoute.Sitemap = INDEXABLE_STATIC_ROUTES.flatMap(
    (route) => {
      const languages = buildLanguageAlternates(route.path);
      const lastMod = new Date(`${route.lastModified}T00:00:00.000Z`);
      return INDEXABLE_LOCALES.map((locale) => ({
        url: `${siteUrl}${localizePath(route.path, locale)}`,
        lastModified: lastMod,
        ...(languages ? { alternates: { languages } } : {}),
      }));
    }
  );

  const calculatorEntries: MetadataRoute.Sitemap = CALCULATORS.flatMap((calc) => {
    const basePath = `/${calc.slug}/`;
    const languages = buildLanguageAlternates(basePath);
    const calcLastMod = new Date(`${calc.lastReviewed}T00:00:00.000Z`);

    return INDEXABLE_LOCALES.map((locale) => ({
      url: `${siteUrl}${localizePath(basePath, locale)}`,
      lastModified: calcLastMod,
      ...(languages ? { alternates: { languages } } : {}),
    }));
  });

  return [...staticEntries, ...calculatorEntries];
}
