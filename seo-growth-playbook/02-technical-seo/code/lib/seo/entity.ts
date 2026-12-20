import { COMPANY } from "@/config/company";
import { SEO_CONFIG } from "./config";

/**
 * Stable schema.org identifiers for the company and its offices.
 *
 * The full entity graph (Organization + office LocalBusiness nodes) is emitted
 * only on the pages that describe the company itself: home, about, contact and
 * the office location pages. Every other page refers to the company by
 * `@id` through `orgRef()`, so search engines see one entity instead of a
 * differently-shaped Organization node on each template.
 */
export const ORG_ID = `${COMPANY.siteUrl}/#organization`;

/**
 * One stable @id per physical office. Once published, never change an id:
 * other pages and external graphs may already reference it.
 */
export const OFFICE_IDS = {
  headOffice: `${COMPANY.siteUrl}/#head-office`,
  // branchCity: `${COMPANY.siteUrl}/#branch-city`,
} as const;

export function websiteId(locale: string) {
  return locale === SEO_CONFIG.defaultLocale
    ? `${COMPANY.siteUrl}/#website`
    : `${COMPANY.siteUrl}/${locale}/#website`;
}

/** Minimal Organization node for provider/publisher/author properties. */
export function orgRef(locale: string) {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: locale === "ar" && COMPANY.nameAr ? COMPANY.nameAr : COMPANY.name,
    url: COMPANY.siteUrl,
  };
}
