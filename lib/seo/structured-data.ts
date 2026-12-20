import { SEO_CONFIG } from "./config";
import { toAbsoluteUrl } from "./urls";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

/**
 * Generates a Schema.org BreadcrumbList object with guaranteed absolute URLs.
 */
export function createBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const rawUrl = item.url.startsWith("http")
        ? item.url
        : toAbsoluteUrl(item.url);
      const cleanUrl = rawUrl.replace(/\/+$/, "");

      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: cleanUrl || SEO_CONFIG.siteUrl,
      };
    }),
  };
}
