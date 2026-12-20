import type { MetadataRoute } from "next";
import { SEO_CONFIG, getLanguageAlternates, getLocalizedUrl } from "@/lib/seo";
// Written by scripts/content-dates.mjs from git history. Run `pnpm seo:dates` before committing content.
import contentDates from "@/lib/content-dates.json";
// import { services } from "@/lib/services-data";
// import { products } from "@/content/products/registry";

const changed = (key: string) => {
  const date = (contentDates as Record<string, string>)[key];
  return date ? new Date(date) : undefined;
};

type Entry = { path: string; priority: number; frequency: "weekly" | "monthly"; dateKey: string };

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Entry[] = [
    { path: "", priority: 1, frequency: "weekly", dateKey: "page:" },
    { path: "about", priority: 0.9, frequency: "monthly", dateKey: "page:about" },
    { path: "services", priority: 0.9, frequency: "weekly", dateKey: "page:services" },
    // The request/RFQ page is the conversion target: give it high priority and link it from every page.
    { path: "request-quote", priority: 0.95, frequency: "weekly", dateKey: "page:request-quote" },
    { path: "contact", priority: 0.8, frequency: "monthly", dateKey: "page:contact" },
    // Privacy, terms and the HTML sitemap are deliberately absent: Google reports
    // boilerplate pages as "Crawled - currently not indexed", and listing them is a
    // standing request to index pages it has already declined. Link them from the footer.

    // ...services.map((s) => ({ path: `services/${s.id}`, priority: 0.8, frequency: "weekly", dateKey: "services" })),
    // ...products.filter((p) => p.status === "published").map((p) => ({
    //   path: `products/${p.group}/${p.slug}`, priority: 0.75, frequency: "monthly", dateKey: `product:${p.slug}`,
    // })),
  ];

  return pages.flatMap((page) => {
    const lastModified = changed(page.dateKey);
    const alternates = { languages: getLanguageAlternates(page.path) };
    return SEO_CONFIG.locales.map((locale) => ({
      url: getLocalizedUrl(SEO_CONFIG.siteUrl, locale, page.path),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: page.frequency,
      priority: page.priority,
      alternates,
    }));
  });
}
