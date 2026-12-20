import { COMPANY } from "@/config/company";

/**
 * Arabic is the default locale and is served without a prefix (`/services`);
 * English is prefixed (`/en/services`). x-default points to Arabic
 * (owner decision 2026-12-20, docs/seo/business-goals.md).
 */
export const SEO_CONFIG = {
  siteUrl: COMPANY.siteUrl,
  siteName: { en: COMPANY.name, ar: COMPANY.nameAr } as Record<string, string>,
  locales: ["ar", "en"] as const,
  defaultLocale: "ar" as const,
  xDefaultLocale: "ar" as const,
  defaultOgImage: {
    url: "/images/og-image.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Gulf Orbit Green: trees, palms and plants for projects in Riyadh",
      ar: "جلف أوربت جرين: توريد الأشجار والنخيل والشتلات للمشاريع في الرياض",
    } as Record<string, string>,
  },
  localeMetadata: {
    ar: { lang: "ar", hreflang: "ar-SA", ogLocale: "ar_SA", dir: "rtl" as const },
    en: { lang: "en", hreflang: "en-SA", ogLocale: "en_US", dir: "ltr" as const },
  } as Record<string, { lang: string; hreflang: string; ogLocale: string; dir: "rtl" | "ltr" }>,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large" as const, "max-snippet": -1 },
  },
};

export type SupportedLocale = (typeof SEO_CONFIG.locales)[number];

export function isLocale(value: string): value is SupportedLocale {
  return (SEO_CONFIG.locales as readonly string[]).includes(value);
}
