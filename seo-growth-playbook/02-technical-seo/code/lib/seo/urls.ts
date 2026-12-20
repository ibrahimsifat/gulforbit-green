import { SEO_CONFIG } from "./config";

const LOCALE_PREFIX = new RegExp(`^/?(${SEO_CONFIG.locales.join("|")})(/|$)`);

/**
 * Normalizes a raw path by stripping query parameters, hash fragments,
 * leading/trailing slashes, and any locale prefix.
 */
export function cleanPath(path = ""): string {
  if (!path) return "";
  const withoutHash = path.split("#")[0] || "";
  const withoutQuery = withoutHash.split("?")[0] || "";
  return withoutQuery
    .replace(LOCALE_PREFIX, "")
    .replace(/^\/+/, "")
    .replace(/\/+$/, "");
}

/**
 * Internal localized path for navigation or `<Link>`.
 * The default locale is unprefixed; every other locale gets `/<locale>`.
 */
export function getLocalizedPath(locale: string, path = ""): string {
  const cleaned = cleanPath(path);
  const normalized = cleaned ? `/${cleaned}` : "";
  return locale === SEO_CONFIG.defaultLocale ? normalized || "/" : `/${locale}${normalized}`;
}

/** Fully qualified URL for a locale and path. Never a trailing slash. */
export function getLocalizedUrl(baseUrl: string = SEO_CONFIG.siteUrl, locale: string, path = ""): string {
  const base = baseUrl.replace(/\/+$/, "");
  const localizedPath = getLocalizedPath(locale, path);
  if (localizedPath === "/") return base;
  return `${base}${localizedPath}`;
}

/** Canonical URL: HTTPS site URL, clean path, no query, no fragment. */
export function getCanonicalUrl(locale: string, path = "", baseUrl: string = SEO_CONFIG.siteUrl): string {
  return getLocalizedUrl(baseUrl, locale, path);
}

/** Converts a relative path into an absolute site URL. */
export function toAbsoluteUrl(path = "", baseUrl: string = SEO_CONFIG.siteUrl): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const base = baseUrl.replace(/\/+$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
