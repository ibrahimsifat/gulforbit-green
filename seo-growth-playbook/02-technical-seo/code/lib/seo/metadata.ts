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
  image?:
    | string
    | {
        url: string;
        width?: number;
        height?: number;
        alt?: string;
      };
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
  keywords?: string | string[];
  overrideSiteName?: string;
}

/**
 * Builds a standardized, production-grade Next.js Metadata object.
 * Enforces canonical URLs, reciprocal hreflang alternates, Open Graph,
 * Twitter cards, and strict robots directives.
 */
export function createPageMetadata({
  locale,
  path = "",
  title,
  description,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  noindex = false,
  keywords,
  overrideSiteName,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = getCanonicalUrl(locale, path);
  const alternates = getLanguageAlternates(path);
  const siteName =
    overrideSiteName ||
    SEO_CONFIG.siteName[locale] ||
    SEO_CONFIG.siteName[SEO_CONFIG.defaultLocale];

  const cleanDescription = toMetaDescription(description);

  // Resolve Open Graph Image
  let ogImage: {
    url: string;
    width?: number;
    height?: number;
    alt: string;
  };

  if (typeof image === "string" && image.trim()) {
    ogImage = {
      url: toAbsoluteUrl(image),
      alt: title,
    };
  } else if (image && typeof image === "object" && image.url) {
    ogImage = {
      url: toAbsoluteUrl(image.url),
      ...(image.width ? { width: image.width } : {}),
      ...(image.height ? { height: image.height } : {}),
      alt: image.alt || title,
    };
  } else {
    ogImage = {
      url: toAbsoluteUrl(SEO_CONFIG.defaultOgImage.url),
      width: SEO_CONFIG.defaultOgImage.width,
      height: SEO_CONFIG.defaultOgImage.height,
      alt:
        SEO_CONFIG.defaultOgImage.alt[locale] ||
        SEO_CONFIG.defaultOgImage.alt[SEO_CONFIG.defaultLocale],
    };
  }

  const localeMeta =
    SEO_CONFIG.localeMetadata[locale] ||
    SEO_CONFIG.localeMetadata[SEO_CONFIG.defaultLocale];
  const alternateOgLocales = SEO_CONFIG.locales
    .filter((l) => l !== locale)
    .map((l) => SEO_CONFIG.localeMetadata[l]?.ogLocale)
    .filter(Boolean) as string[];

  const robots = noindex
    ? {
        index: false,
        follow: true,
        nocache: true,
        googleBot: {
          index: false,
          follow: true,
          noimageindex: true,
        },
      }
    : SEO_CONFIG.robots;

  // The layout appends " | <site name>". Drop it when that would push the
  // title past 60 characters, where Google starts truncating; og:site_name
  // still carries the brand.
  const withBrand = `${title} | ${siteName}`;

  const baseMetadata: Metadata = {
    title: withBrand.length > 60 ? { absolute: title } : title,
    description: cleanDescription,
    metadataBase: new URL(SEO_CONFIG.siteUrl),
    alternates: {
      canonical: canonicalUrl,
      // hreflang must only point at indexable pages, so a noindex page
      // leaves the set rather than handing Google a noindex return link.
      ...(noindex ? {} : { languages: alternates }),
    },
    openGraph: {
      title,
      description: cleanDescription,
      url: canonicalUrl,
      siteName,
      locale: localeMeta.ogLocale,
      alternateLocale: alternateOgLocales,
      type,
      images: [ogImage],
      ...(type === "article" && publishedTime
        ? { publishedTime, modifiedTime: modifiedTime || publishedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: cleanDescription,
      images: [ogImage.url],
      creator: SEO_CONFIG.twitterHandle,
      site: SEO_CONFIG.twitterHandle,
    },
    robots,
  };

  if (keywords) {
    baseMetadata.keywords = Array.isArray(keywords)
      ? keywords.join(", ")
      : keywords;
  }

  return baseMetadata;
}
