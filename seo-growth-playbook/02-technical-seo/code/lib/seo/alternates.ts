import { SEO_CONFIG } from "./config";
import { getLocalizedUrl } from "./urls";

/**
 * Reciprocal hreflang alternates for one path: the bare language code, the
 * language-region code from `localeMetadata`, and x-default. Every page emits
 * the same set, which is what makes them reciprocal. The crawl gate checks it.
 */
export function getLanguageAlternates(path: string = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const locale of SEO_CONFIG.locales) {
    const url = getLocalizedUrl(SEO_CONFIG.siteUrl, locale, path);
    out[locale] = url;
    const regional = SEO_CONFIG.localeMetadata[locale]?.hreflang;
    if (regional && regional !== locale) out[regional] = url;
  }
  out["x-default"] = getLocalizedUrl(SEO_CONFIG.siteUrl, SEO_CONFIG.xDefaultLocale, path);
  return out;
}
