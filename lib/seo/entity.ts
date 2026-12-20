import { COMPANY } from "@/config/company";
import { SEO_CONFIG } from "./config";

/**
 * Stable schema.org ids. The full entity graph is emitted on home, about and
 * contact only; every other page references the company by @id.
 * Never change an id once published.
 */
export const ORG_ID = `${COMPANY.siteUrl}/#organization`;
export const BUSINESS_ID = `${COMPANY.siteUrl}/#business`;

export function websiteId(locale: string) {
  return locale === SEO_CONFIG.defaultLocale ? `${COMPANY.siteUrl}/#website` : `${COMPANY.siteUrl}/${locale}/#website`;
}

export function orgRef(locale: string) {
  return { "@type": "Organization", "@id": ORG_ID, name: locale === "ar" ? COMPANY.nameAr : COMPANY.name, url: COMPANY.siteUrl };
}

/** Organization + business node. Fields waiting on the owner are omitted, never faked. */
export function entityGraph(locale: string) {
  const ar = locale === "ar";
  const sameAs = COMPANY.profiles.length ? [...COMPANY.profiles] : undefined;
  const org = {
    "@type": "Organization",
    "@id": ORG_ID,
    name: COMPANY.name,
    alternateName: COMPANY.nameAr,
    url: COMPANY.siteUrl,
    logo: { "@type": "ImageObject", url: `${COMPANY.siteUrl}/brand/logo-schema-600.png`, width: 600, height: 364 },
    ...(COMPANY.legalName ? { legalName: COMPANY.legalName } : {}),
    ...(COMPANY.registrationNumber
      ? { identifier: { "@type": "PropertyValue", propertyID: "CR", value: COMPANY.registrationNumber } }
      : {}),
    email: COMPANY.email,
    // Gulf Orbit Green is a brand of Gulf Orbit Company; same legal entity as gulforbit.sa.
    parentOrganization: { "@type": "Organization", "@id": `${COMPANY.parent.url}/#organization`, name: COMPANY.parent.name, url: COMPANY.parent.url },
    telephone: COMPANY.phoneIntl,
    // Topics the company is an authority on, for entity understanding in search and AI answers.
    knowsAbout: [
      "Tree supply", "Palm supply", "Seedling supply", "Landscaping", "Drip irrigation", "Tree planting", "Tree relocation", "Landscape maintenance", "Natural turf", "Planting soil",
      "Native trees of Saudi Arabia", "Ziziphus spina-christi", "Prosopis cineraria", "Azadirachta indica", "Washingtonia robusta",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: COMPANY.phoneIntl,
      contactType: "sales",
      areaServed: "SA",
      availableLanguage: ["ar", "en"],
    },
    ...(sameAs ? { sameAs } : {}),
  };
  const business = {
    "@type": "HomeAndConstructionBusiness",
    "@id": BUSINESS_ID,
    name: ar ? COMPANY.nameAr : COMPANY.name,
    url: COMPANY.siteUrl,
    image: `${COMPANY.siteUrl}/images/og-image.jpg`,
    telephone: COMPANY.phoneIntl,
    email: COMPANY.email,
    parentOrganization: { "@id": ORG_ID },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...COMPANY.openingHours.days],
      opens: COMPANY.openingHours.opens,
      closes: COMPANY.openingHours.closes,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: ar ? COMPANY.address.cityAr : COMPANY.address.city,
      addressRegion: ar ? COMPANY.address.regionAr : COMPANY.address.region,
      addressCountry: COMPANY.address.country,
    },
    areaServed: [
      { "@type": "City", name: ar ? "الرياض" : "Riyadh" },
      ...COMPANY.deliveryCities.map((c) => ({ "@type": "City", name: ar ? c.ar : c.en })),
      { "@type": "Country", name: ar ? "المملكة العربية السعودية" : "Saudi Arabia" },
    ],
  };
  const website = {
    "@type": "WebSite",
    "@id": websiteId(locale),
    url: locale === SEO_CONFIG.defaultLocale ? COMPANY.siteUrl : `${COMPANY.siteUrl}/${locale}`,
    name: ar ? COMPANY.nameAr : COMPANY.name,
    inLanguage: locale,
    publisher: { "@id": ORG_ID },
  };
  return { "@context": "https://schema.org", "@graph": [org, business, website] };
}
