import type { Metadata } from "next";
import { SEO_CONFIG } from "./config";
import { getCanonicalUrl, toAbsoluteUrl } from "./urls";
import { getLanguageAlternates } from "./alternates";
import { toMetaDescription } from "@/lib/meta";

export interface PageMetadataOptions {
  locale: string;
  path?: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
}

/** Canonical, reciprocal hreflang, Open Graph, Twitter and robots for one page. */
export function createPageMetadata({ locale, path = "", title, description, image, type = "website", noindex = false }: PageMetadataOptions): Metadata {
  const canonical = getCanonicalUrl(locale, path);
  const siteName = SEO_CONFIG.siteName[locale] ?? SEO_CONFIG.siteName[SEO_CONFIG.defaultLocale];
  const desc = toMetaDescription(description);
  const og = image
    ? { url: toAbsoluteUrl(image), alt: title }
    : {
        url: toAbsoluteUrl(SEO_CONFIG.defaultOgImage.url),
        width: SEO_CONFIG.defaultOgImage.width,
        height: SEO_CONFIG.defaultOgImage.height,
        alt: SEO_CONFIG.defaultOgImage.alt[locale],
      };
  const localeMeta = SEO_CONFIG.localeMetadata[locale];
  const withBrand = `${title} | ${siteName}`;
  return {
    // Drop the brand suffix when the title already names the brand, or when it
    // would push the title past 60 characters.
    title: { absolute: title.includes(siteName) || withBrand.length > 60 ? title : withBrand },
    description: desc,
    metadataBase: new URL(SEO_CONFIG.siteUrl),
    alternates: { canonical, ...(noindex ? {} : { languages: getLanguageAlternates(path) }) },
    openGraph: {
      title,
      description: desc,
      url: canonical,
      siteName,
      locale: localeMeta.ogLocale,
      alternateLocale: SEO_CONFIG.locales.filter((l) => l !== locale).map((l) => SEO_CONFIG.localeMetadata[l].ogLocale),
      type,
      images: [og],
    },
    twitter: { card: "summary_large_image", title, description: desc, images: [og.url] },
    robots: noindex ? { index: false, follow: true } : SEO_CONFIG.robots,
  };
}
