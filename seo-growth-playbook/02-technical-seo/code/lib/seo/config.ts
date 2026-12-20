import { COMPANY } from "@/config/company";

/**
 * Site-wide SEO settings. Locale rules:
 * - `defaultLocale` is served WITHOUT a prefix (e.g. `/about`).
 * - every other locale is prefixed (e.g. `/en/about`).
 * - `xDefaultLocale` is what hreflang="x-default" points to. It is a business
 *   decision; record it in docs/seo/business-goals.md and don't change it casually.
 *
 * Gulf Orbit: defaultLocale "ar", locales ["ar", "en"], xDefaultLocale "ar".
 * A single-language site: locales ["en"], defaultLocale "en".
 */
export const SEO_CONFIG = {
  siteUrl: COMPANY.siteUrl, // "https://www.example.com", no trailing slash
  siteName: {
    en: COMPANY.name,
    ar: COMPANY.nameAr,
  } as Record<string, string>,
  locales: ["ar", "en"] as const,
  defaultLocale: "ar" as const,
  xDefaultLocale: "ar" as const,
  twitterHandle: "{{@HANDLE}}",
  defaultOgImage: {
    url: "/images/og-image.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "{{Brand}} - {{what you do}} in {{market}}",
      ar: "{{العلامة}} - {{ماذا تقدم}}",
    } as Record<string, string>,
  },
  /** hreflang codes emitted per locale, in addition to the bare language code. */
  localeMetadata: {
    ar: { lang: "ar", hreflang: "ar-SA", ogLocale: "ar_SA", dir: "rtl" as const },
    en: { lang: "en", hreflang: "en-SA", ogLocale: "en_US", dir: "ltr" as const },
  } as Record<string, { lang: string; hreflang: string; ogLocale: string; dir: "rtl" | "ltr" }>,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large" as const,
      "max-snippet": -1,
    },
  },
};

export type SupportedLocale = (typeof SEO_CONFIG.locales)[number];
