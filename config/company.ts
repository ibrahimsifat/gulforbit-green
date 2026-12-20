/**
 * Single source of truth for NAP (Name, Address, Phone) and company identifiers.
 * Values must be byte-identical on the site, schema, llms.txt, Google Business
 * Profile and every directory. Only add a field when the owner has evidenced it
 * (docs/seo/business-goals.md). `null` = waiting on the owner (CONFIRM).
 */
export const COMPANY = {
  name: "Gulf Orbit Green",
  nameAr: "جلف أوربت جرين",

  /** CONFIRM Q1: registered name and CR number. Not emitted while null. */
  legalName: null as string | null,
  legalNameAr: null as string | null,
  registrationNumber: null as string | null,

  siteUrl: "https://gulforbitgreen.com",

  /** Display format used in visible copy. */
  phone: "+966 53 242 9504",
  /** Local format the owner uses in Arabic copy. */
  phoneLocal: "053 242 9504",
  /** E.164, for tel: links and schema. */
  phoneIntl: "+966532429504",
  /** Digits only, for wa.me links. */
  phoneWhatsApp: "966532429504",

  /** CONFIRM Q4. */
  email: null as string | null,

  /** CONFIRM Q13: only profiles opened and confirmed to be this company. */
  profiles: [] as readonly string[],

  /** City we are based in (owner brief). Street address: CONFIRM Q3. */
  address: {
    city: "Riyadh",
    cityAr: "الرياض",
    region: "Riyadh Province",
    regionAr: "منطقة الرياض",
    country: "SA",
  },

  /** Sister company (CONFIRM Q11 before linking publicly). */
  sister: { name: "Gulf Orbit", url: "https://www.gulforbit.sa" },
} as const;

export const telHref = `tel:${COMPANY.phoneIntl}`;

/** wa.me link with a prefilled message, so sales sees which page the enquiry came from. */
export function whatsAppHref(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${COMPANY.phoneWhatsApp}${text}`;
}
