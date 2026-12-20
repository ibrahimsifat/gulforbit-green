/**
 * Single source of truth for NAP (Name, Address, Phone) and company identifiers.
 * Values must be byte-identical on the site, schema, llms.txt, Google Business
 * Profile and every directory. Only add a field when the owner has evidenced it
 * (docs/seo/business-goals.md). `null` = waiting on the owner (CONFIRM).
 */
export const COMPANY = {
  name: "Gulf Orbit Green",
  nameAr: "جلف أوربت جرين",

  /**
   * Gulf Orbit Green is a brand of Gulf Orbit Company (owner, 2026-12-20).
   * Same registered company and CR as gulforbit.sa (../gulf-orbit/config/company.ts).
   */
  legalName: "Gulf Orbit Company",
  legalNameAr: "شركة جلف أوربت",
  registrationNumber: "7023622322",

  siteUrl: "https://gulforbitgreen.com",

  /** Display format used in visible copy. */
  phone: "+966 53 242 9504",
  /** Local format the owner uses in Arabic copy. */
  phoneLocal: "053 242 9504",
  /** E.164, for tel: links and schema. */
  phoneIntl: "+966532429504",
  /** Digits only, for wa.me links. */
  phoneWhatsApp: "966532429504",

  /** Owner, 2026-12-20. The mailbox must exist on the domain before launch. */
  email: "info@gulforbitgreen.com",

  /** CONFIRM Q13: only profiles opened and confirmed to be this company. */
  profiles: [] as readonly string[],

  /** Nursery is ours and in Riyadh (owner, 2026-12-20). Street address and map pin: pending. */
  address: {
    city: "Riyadh",
    cityAr: "الرياض",
    region: "Riyadh Province",
    regionAr: "منطقة الرياض",
    country: "SA",
  },

  /** Sunday–Thursday (owner, 2026-12-20). */
  openingHours: {
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "08:00",
    closes: "17:00",
  },

  /** Cities confirmed for delivery besides Riyadh (owner, 2026-12-20). */
  deliveryCities: [{ en: "Al-Kharj", ar: "الخرج" }],

  /** Parent brand: same company (owner approved saying so and linking, 2026-12-20). */
  parent: { name: "Gulf Orbit", nameAr: "جلف أوربت", url: "https://www.gulforbit.sa" },
} as const;

export const mailHref = `mailto:${COMPANY.email}`;
export const telHref = `tel:${COMPANY.phoneIntl}`;

/** wa.me link with a prefilled message, so sales sees which page the enquiry came from. */
export function whatsAppHref(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${COMPANY.phoneWhatsApp}${text}`;
}
