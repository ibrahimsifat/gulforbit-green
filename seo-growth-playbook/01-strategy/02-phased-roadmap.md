# Phased roadmap

The order that worked on Gulf Orbit, generalised. Phases 0–2 are blocking. After that, on-site work
(3–6) and off-site work (8) run **in parallel**, not one after the other. That's the biggest change
from how we actually did it.

Each phase lists its exit criteria. Don't start a phase's publishing work until the previous
blocking phase has met its criteria.

---

## Phase 0: Evidence and objective (blocking, 1–2 days)

- Run the owner interview: [`../prompts/01-business-goals-interview.md`](../prompts/01-business-goals-interview.md).
- Write `docs/seo/business-goals.md` from [`../templates/business-goals.template.md`](../templates/business-goals.template.md): objective, pillars, lead definition, approved facts (with scope and date), pending evidence, owner decisions, glossary, banned words.
- Put NAP and identifiers in `config/company.ts` (one source).
- Put approved sentences in `lib/claims.ts`; banned phrases in `scripts/banned-claims.mjs`.

**Exit:** every fact on the current site is either in the approved list, on the pending list, or removed.

## Phase 1: Claims purge (blocking)

- Search the codebase and rendered HTML for every banned phrase and every number. Remove or replace with `fact()`.
- Check emails, PDFs, image alt text, schema, `llms.txt`, and the social profiles.
- Add the banned-claims check to tests and the crawl.

**Exit:** crawl reports 0 banned claims on every page.

## Phase 2: Technical foundation (blocking)

Follow [`../02-technical-seo/checklist.md`](../02-technical-seo/checklist.md):
canonicals, hreflang, sitemap with real `lastmod` from git, robots with AI crawlers, one entity graph
with `@id`, metadata builder with title/description limits, lowercase redirect, security headers,
Core Web Vitals budgets, and the **crawl gate** in CI.

**Exit:** `seo-crawl` passes on the local build for every sitemap URL.

## Phase 3: Measurement baseline

- Search Console (domain property) + Bing Webmaster Tools (import from GSC) + GA4.
- Record a dated baseline: [`../templates/baseline.template.md`](../templates/baseline.template.md).
- Build the query → page map from real GSC rows: [`../templates/keyword-map.template.md`](../templates/keyword-map.template.md).
- Run the AI prompt benchmark once: [`../04-geo-ai-visibility/geo-playbook.md`](../04-geo-ai-visibility/geo-playbook.md).

**Exit:** baseline doc committed with date ranges and data-quality notes.

## Phase 4: Conversion system

Before driving any traffic, make sure it can convert.
- Define the **actionable lead** (the 4–5 fields that make a request quotable).
- One strong request form (multi-step, attribution captured), mounted on a dedicated request page and inline on money pages.
- CTA matrix by page type, WhatsApp/phone with context, mobile bottom bar.
- See [`../06-conversion-measurement/playbook.md`](../06-conversion-measurement/playbook.md).

**Exit:** every commercial page has a primary CTA to the request form; test submission reaches the inbox with source page and UTM.

## Phase 5: Page-type system (the core build)

Move content into **one file per entity** with a typed `define.ts` and a `registry.ts`, then write
each page type to its standard ([`../03-content-system/page-types.md`](../03-content-system/page-types.md)).
Suggested order, highest buyer intent first:

1. Service pages (the money pages)
2. Product / trade / catalogue-item pages (where buyers name exactly what they need)
3. Location pages (only where the business really serves)
4. Service × city pages (only with city-specific content, not reworded location pages)
5. Industry pages (crew/solution composition per industry)
6. Hubs (intro + links, not bare lists), FAQ hub, glossary

Each type gets a guard test **before** its pages are written.

**Exit:** all page types meet their floors; tests green; crawl green.

## Phase 6: Content clusters

- Plan 5–6 clusters of articles, each chosen because a buyer searches it while deciding **whether and from whom to buy** ([`../templates/content-plan.template.md`](../templates/content-plan.template.md)).
- Every article names the service page it sends readers to. If there's no honest answer, don't write it.
- ~2–4 articles a month at a quality one person can sustain. Improving a page-2 article beats a new one.

## Phase 7: GEO / AI answer visibility

`llms.txt` with approved facts, answer snippets, entity disambiguation, tables, `dateModified`,
IndexNow on deploy, monthly prompt benchmark.

## Phase 8: Off-site authority (start in week 1, alongside Phase 2)

Google Business Profile (correct category, NAP, photos, weekly posts, **reviews programme**),
Bing Places, LinkedIn company page and articles, 15–20 quality directories, the "top companies"
list pages that AI answers cite, short real videos, a few honest Q&A answers.
See [`../05-off-site-authority/playbook.md`](../05-off-site-authority/playbook.md).

## Phase 9: Proof and E-E-A-T

Real project list (with a disclosure), anonymised case studies with documents on file, a named
reviewer with `Person` schema, real photos. **Owner-gated**: never invent any of it.

## Phase 10: Routines

Weekly lead log, monthly GSC quick wins + AI benchmark + GBP routine, quarterly audit and
competitive re-run, annual regulatory/claims re-audit. See [`../07-routines/`](../07-routines/).

---

## Suggested 90-day calendar

| Weeks | On-site | Off-site | Measurement |
|---|---|---|---|
| 1 | Phase 0–1 (evidence, purge) | Audit GBP/LinkedIn/Facebook/directories for NAP and banned wording; fix the NAP | Connect GSC, Bing, GA4 |
| 2 | Phase 2 (technical + crawl gate) | GBP category, services, photos, description; LinkedIn page | Baseline doc, keyword map, AI benchmark #1 |
| 3–4 | Phase 4 (conversion) + Phase 5 start (services, products) | Reviews programme starts; Bing Places; 3–5 directories | Lead log starts |
| 5–8 | Phase 5 (locations, industries, hubs) | Weekly GBP posts; 2 LinkedIn articles; list-page outreach | Monthly routine #1 |
| 9–12 | Phase 6 (2–4 articles/month), Phase 9 if evidence exists | Directories to 15; short videos | Monthly routine #2, AI benchmark #3, 90-day review |
