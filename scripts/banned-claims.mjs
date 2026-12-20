// Phrases that must never render on the site: in visible text, titles, meta
// descriptions or JSON-LD. The crawl gate (seo-crawl.mjs) and the content tests
// both import this list.
//
// Keep entries to EXACT risky wording. Legitimate buyer guidance may still
// mention a certification body or a big client's name ("which trades need a
// TUV card"); what's banned is the claim about us ("TUV-certified company").
//
// Workflow:
// - When the owner can't evidence a phrase, add it here with a dated comment.
// - When the owner WITHDRAWS a fact, delete it from lib/claims.ts and add its
//   phrasing here the same day, in every language.
// - Never delete an entry without a dated evidence record in business-goals.md.
// - A guide may QUOTE a phrase as a red flag ("be wary of suppliers who say
//   'all our workers are certified'"). The scanner can't tell a quote from a
//   claim, so rephrase the quote ("blanket claims that every worker is
//   certified") rather than weakening the pattern.
//
// Tested against gulforbit.sa (330 pages): the patterns below produce no false
// positives on place descriptions ("Riyadh has the largest volume of…"), shift
// patterns ("24/7 continuous operations") or scoped wording ("Aramco-certified
// workers are available").
//
// The starter list below is the generic core of Gulf Orbit's ~100 entries.

export const BANNED_CLAIMS = [
  // ---- Superlatives nobody can evidence ----
  /\bleading (provider|supplier|company)/i,
  /\bpremier\b/i,
  // Only about us: "Riyadh has the largest volume of construction" is a legitimate fact about a place.
  /\b(the )?largest (provider|supplier|company|contractor)\b/i,
  /\b(we are|we're) the largest\b/i,
  /\bbest in (the )?(industry|market|region)/i,
  /\bnumber one\b|\b#1\b/i,
  /\bproven track record\b/i,
  /\btrusted by\b/i,
  /\bindustry[- ]leading\b/i,
  /\bworld[- ]class\b/i,
  /المزود الرائد|الرائدة في/,
  /الأفضل في/,

  // ---- Guarantees and absolutes ----
  /\bwe guarantee\b/i,
  /\bguaranteed\b/i,
  /\b100% (compliant|compliance|satisfaction|staffed)\b/i,
  /\bfull(y)? compliant\b|\bfull compliance\b/i,
  /\bcomplete (regulatory )?compliance\b/i,
  /نضمن/,
  /الامتثال الكامل/,

  // ---- Speed promises beyond the approved fact ----
  /\bsame[- ]day (delivery|mobili[sz]ation|dispatch)\b/i,
  // Only as a promise about us: "24/7 continuous operations" is a shift pattern the buyer chooses.
  /\b24\/7 (support|service|availability|hotline|response|mobili[sz]ation|dispatch)\b/i,
  /\bavailable 24\/7\b/i,
  /\bimmediate (deployment|replacement|delivery)\b/i,
  /\brapid (deployment|mobili[sz]ation|dispatch)\b/i,

  // ---- Unverified quality processes ----
  /\bvetted (workers|staff|team|professionals)\b/i,
  /\bpre-screened\b/i,
  // Blanket certification. Scoped wording such as "{{Body}}-certified workers are available" stays allowed.
  /\b(all|fully) (of )?(our )?certified (workers|staff|team)\b/i,
  /\ball (our )?(workers|staff|technicians) are certified\b/i,

  // ---- Fake social proof ----
  /★★★★★/,

  // ---- Gulf Orbit Green (2026-12-20, docs/seo/business-goals.md) ----
  /\bbest (price|prices|quality|nursery|supplier)\b/i,
  /\bcheapest\b|\blowest price/i,
  /\b\d+\+? years of experience\b/i,
  /\bISO[- ]?\d{4,5}\b/,
  /أفضل الأسعار|أقل الأسعار|أرخص/,
  /خبرة (تزيد عن |أكثر من )?\d+/,
  /أكبر مشتل|المشتل الأكبر/,
  /ضمان (مكتوب|شامل|استبدال)/,
  /معتمدون|شركة معتمدة/,
  // Until Q2 confirms the nursery is ours and where it is:
  /\bour nursery\b/i,
  /مشتلنا|مشاتلنا/,

  // ---- Project-specific (add yours, with a date) ----
  // 2026-09-27: owner withdrew giga-project history
  // /projects at NEOM/i,
  // 2026-09-28: no approved-vendor registration
  // /{{BigClient}}[- ](approved|vendor)/i,
  // /{{BigClient}} (project )?partner/i,
  // Build/render bugs worth catching forever:
  /\. undefined\.|\bundefined undefined\b/,
];
