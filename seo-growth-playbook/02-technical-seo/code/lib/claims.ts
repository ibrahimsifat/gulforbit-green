import { COMPANY } from "@/config/company";

/**
 * Public facts, and the ONLY wording they may be published in.
 *
 * Every string below must be an owner-confirmed fact recorded in
 * docs/seo/business-goals.md ("Approved facts") with its date, source and
 * scope. Page copy, FAQ answers and llms.txt reuse these strings through
 * `fact()` rather than paraphrasing them. Paraphrase is how
 * "48–72 hours from purchase order, subject to worker documents and site
 * approvals" turns into "48-hour mobilization", which the company cannot
 * stand behind.
 *
 * Rules for this file:
 * - A fact with a condition keeps the condition in every language.
 * - A conditional fact never goes in a <title> or meta description (no room
 *   for the condition). Use an unconditional fact there instead. The crawl
 *   gate enforces this for the patterns in CONDITIONAL_CLAIMS (seo-crawl.mjs).
 * - When the owner withdraws a fact, delete it here AND add its phrasing to
 *   scripts/banned-claims.mjs the same day.
 */
export const CLAIMS = {
  /** Count of entries in the published catalogue/register; a test reconciles it. */
  documentedOfferings: 0, // {{e.g. 57 trades}}
  registrationNumber: COMPANY.registrationNumber,
  /** Year of registration: registration, not "years of operation". */
  registeredSince: COMPANY.registrationDate.slice(0, 4),
} as const;

type Localized = { en: string; ar: string };

/**
 * Examples from Gulf Orbit, kept to show the shape. Replace them all.
 * Note how each states its scope and condition, and how history claims say
 * exactly what the relationship was ("to contractors working on", not "for").
 */
export const FACTS = {
  responseTime: {
    en: "Complete requests get a response within 24 hours: a priced quotation, or an acknowledgement with any questions needed to price it.",
    ar: "نرد على الطلبات المكتملة خلال 24 ساعة بعرض سعر، أو بتأكيد استلام مع أي استفسارات لازمة للتسعير.",
  },
  delivery: {
    en: "{{Delivery / mobilization / lead time}} takes {{X–Y}} from {{start event}}, subject to {{conditions}}.",
    ar: "{{…}}",
  },
  offices: {
    en: "Offices in {{City A}} (head office) and {{City B}}; {{offer}} supplied to {{service area}}.",
    ar: "{{…}}",
  },
  history: {
    en: "{{Brand}} has supplied {{what}} to {{exact relationship, e.g. contractors working on}} projects including {{list}}.",
    ar: "{{…}}",
  },
} as const satisfies Record<string, Localized>;

export type FactKey = keyof typeof FACTS;

export function fact(key: FactKey, locale: string): string {
  return locale === "ar" ? FACTS[key].ar : FACTS[key].en;
}
