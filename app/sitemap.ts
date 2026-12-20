import type { MetadataRoute } from "next";
import { SERVICES } from "@/content/services";
import { SPECIES } from "@/content/species";
import { SEO_CONFIG, getLanguageAlternates, getLocalizedUrl } from "@/lib/seo";

export const dynamic = "force-static";

// Privacy and terms are deliberately absent (noindex boilerplate; linked from the footer).
const PAGES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "services", priority: 0.9 },
  ...SERVICES.map((s) => ({ path: `services/${s.slug}`, priority: 0.9 })),
  { path: "request-quote", priority: 0.9 },
  { path: "trees", priority: 0.8 },
  ...SPECIES.map((s) => ({ path: `trees/${s.slug}`, priority: 0.7 })),
  { path: "nursery", priority: 0.7 },
  { path: "faq", priority: 0.6 },
  { path: "about", priority: 0.6 },
  { path: "contact", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) =>
    SEO_CONFIG.locales.map((locale) => ({
      url: getLocalizedUrl(SEO_CONFIG.siteUrl, locale, page.path),
      changeFrequency: "monthly" as const,
      priority: page.priority,
      alternates: { languages: getLanguageAlternates(page.path) },
    })),
  );
}
