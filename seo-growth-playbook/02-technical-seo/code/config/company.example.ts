/**
 * Single source of truth for NAP (Name, Address, Phone) and verified company
 * identifiers. Copy to config/company.ts and replace every {{PLACEHOLDER}}.
 *
 * Local SEO and AI entity resolution depend on these values being
 * BYTE-IDENTICAL everywhere they appear: site copy, schema, llms.txt, Google
 * Business Profile, LinkedIn, Facebook and every directory. On Gulf Orbit the
 * phone number had been duplicated across 13 files and drifted into five
 * values before this file existed.
 *
 * Only add a field here when company documentation evidences it.
 */
export const COMPANY = {
  /** Brand name used in running copy. */
  name: "{{Brand}}",
  /** Brand in the second script, if any (transliterate, don't translate). Remove if single-language. */
  nameAr: "{{العلامة}}",

  /** Registered name exactly as on the registration certificate. Must match schema `legalName`. */
  legalName: "{{Brand Company}}",
  legalNameAr: "{{شركة العلامة}}",

  siteUrl: "https://www.{{domain}}",

  /** Company registration number. Emitted as schema `identifier`; the strongest disambiguator. */
  registrationNumber: "{{CR / company number}}",
  /** Registration date (ISO). The only defensible `foundingDate` unless you have an older record. */
  registrationDate: "{{YYYY-MM-DD}}",

  /** Display format for visible copy. */
  phone: "{{+00 00 000 0000}}",
  /** E.164, for tel: links and schema. */
  phoneIntl: "{{+000000000000}}",
  /** Digits only, for wa.me links. */
  phoneWhatsApp: "{{000000000000}}",

  email: "{{info@domain}}",

  /**
   * Profiles of THIS company elsewhere, emitted as schema `sameAs`.
   * Every URL must be opened and confirmed: a namesake's profile here merges
   * your identity with theirs, which is worse than no URL at all.
   */
  profiles: [
    // "https://www.linkedin.com/company/{{slug}}",
  ] as readonly string[],

  /** Google Business Profile as a stable Knowledge Graph / cid URL (not a share short link). */
  googleBusinessProfile: "{{https://www.google.com/search?kgmid=/g/...}}",

  address: {
    street: "{{street}}",
    city: "{{city}}",
    region: "{{region}}",
    postalCode: "{{postcode}}",
    country: "{{ISO-2}}",
  },
  /** Must match the map pin on the Google Business Profile. */
  geo: { latitude: 0, longitude: 0 },

  openingHours: {
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "08:00",
    closes: "17:00",
  },
} as const;

/** Builds a WhatsApp deep link with context, so sales sees the source before replying. */
export function whatsAppHref(context?: string) {
  const text = context ? `?text=${encodeURIComponent(context)}` : "";
  return `https://wa.me/${COMPANY.phoneWhatsApp}${text}`;
}
