# Case study: gulforbit.sa (September 2026)

A bilingual (Arabic default, English at `/en`) B2B site for a Saudi manpower and scaffolding
supplier. Next.js 16 on Vercel, `next-intl`, content in TypeScript files, no CMS.

This is the reference implementation for everything in this playbook. When a template says
"see the worked example", it means the files named here, in the `gulf-orbit` repository.

---

## 1. Starting point (before 25 September 2026)

| Problem | Why it mattered |
|---|---|
| **Fabricated or unevidenced claims** all over the site: "since 2013", "TUV-certified", "Aramco approved", "full Ajeer compliance", "we guarantee", "leading", "24/7", giga-project names | A procurement team checks these. AI answers repeated them as fact, and kept repeating them weeks after removal because old copies stayed in the index |
| **Blended identity.** AI answers described a *different* company with a similar name (Gulf Orbit Trading Services) as if it were this one | Branded searches and "review" prompts sent buyers to the wrong business |
| **Thin, templated pages.** Trade, location and city pages were short and near-duplicate | Nothing distinctive for Google or an AI engine to cite |
| **Contradicting numbers.** Phone number duplicated in 13 files and drifted into 5 values; mobilisation time stated four different ways | Inconsistent NAP (name, address, phone) weakens local ranking and entity resolution |
| **Leads went to a generic contact page** | Traffic without an RFQ path is wasted |
| **No guardrails.** Any edit could reintroduce a claim, drop a canonical, or break hreflang | Quality decayed with every change |

## 2. What we did, in order

| Date | Work | Key commits / files |
|---|---|---|
| 25 Sep | **Evidence first.** Owner interview → `docs/seo/business-goals.md`: approved facts with exact scope, banned words, EN/AR glossary, pending evidence. Built `lib/claims.ts` (the only allowed wording of each fact) and `scripts/banned-claims.mjs` | business-goals.md, claims.ts |
| 25 Sep | **AI visibility baseline.** 10 grounded prompts; score 27/100; entity collision found. Added entity schema (`legalName`, `alternateName`, CR `identifier`), `llms.txt`, AI crawler allow-list | ai-visibility-2026-09-25.md |
| 25 Sep | **On-page quick wins** from Search Console queries at positions 5–15: title = H1 = query, first paragraph answers the searcher | docs/plan/07-on-page-quick-wins.md |
| 26 Sep | **Performance:** stop shipping data files to the browser, self-host trimmed fonts, cut mobile Total Blocking Time ~70% on home | PERF commits |
| 26 Sep | **Technical fixes** from a Screaming Frog crawl: hreflang, meta length, duplicate H2s, image alt; `/faq` hub; FAQ blocks on hubs for answer extraction | SEO commits |
| 27 Sep | **Content system:** one file per entity (`content/trades/<group>/<slug>.ts`, locations, industries, service×city) with `define.ts` + `registry.ts`; guard tests with word floors, 6 FAQs, EN/AR parity | Phases 0–6 of trades |
| 27 Sep | **55 trade pages, 18 location pages, 13 service × city pages, 8 industry pages** upgraded to the standard, each with answer snippet, buyer checks, crew shape, RFQ checklist | content/** |
| 27 Sep | Owner **withdrew** a giga-project claim (NEOM/Red Sea/Qiddiya) two days after confirming it verbally → removed everywhere and added to the banned list | 0c55c37 |
| 28 Sep | **Docs pruned** to a single plan of record (MASTER-PLAN) + source of truth (business-goals). **Off-site plan**: live audit of Google Business Profiles, LinkedIn, Facebook found wrong category, two phone numbers, wrong founding year, banned wording on LinkedIn | docs/plan/08 |
| 28 Sep | Crawl gate defaults to **local build**: production crawls had burned 726K of 1M monthly Vercel ISR units | seo-crawl.mjs |
| 29 Sep | **Unique images** for 60 pages; **page scorecard** of all 328 URLs by type; fixes: CTAs point to the RFQ form, `dateModified` from git history, thin checklists expanded, hub intros | page-scorecard-2026-09-29.md |
| 29 Sep | **Proof content:** 14 owner-confirmed projects published *as a list only*, with a disclosure line (workers supplied through contractors, not a relationship with the project owner) | lib/project-experience.ts |
| 30 Sep | **Audit pass:** found 49 meta descriptions stating the SLA without its condition → fixed at source + new crawl guard so it can't return | audit-2026-09-30.md |

About 66 commits in 6 days, with Claude doing the code and drafting, and the owner answering
evidence questions.

## 3. Results at the end of the quarter's first pass

| Measure | Before | After |
|---|---|---|
| Pages passing the crawl gate | — (no gate) | **330 / 330** |
| Banned or unconditioned claims in rendered HTML | dozens | **0** (51 snippet violations found and fixed on 30 Sep) |
| Broken internal links / redirecting internal links | unknown | 0 / 0 of 337 targets |
| Max click depth from `/` and `/en` | unknown | 3 |
| Pages with < 3 inbound internal links | unknown | 0 |
| Lighthouse mobile (3 templates) | — | Perf 80–83, SEO 100, A11y 100, LCP 2.0–2.3 s, CLS ≤ 0.02 |
| Search Console, Saudi Arabia | 564 impr / 17 clicks (June, 30 d) | 4,743 impr / 159 clicks (Jul–Sep, 90 d): **~2.8× per 30 days** |
| Informational rankings | — | "ajeer contract" pos 2.1, "e&i technician" 3.7, "pipe fitter" 6.2 |
| Commercial "company in <city>" rankings | — | Still page 2–5 (Dammam pos 22–38, Riyadh 26–45) |
| AI visibility (non-branded prompts naming us) | 0 / 13 | 0 / 13 (authority gap, not content gap) |
| Content strategy score (self-assessed rubric) | — | 78 → 81 / 100 |

## 4. What we'd tell ourselves on day one

1. **Write the facts register before a single page.** Every later hour spent removing claims was an hour not spent building.
2. **Nothing goes live on a verbal confirmation.** The giga-project claim was confirmed, published and withdrawn within 48 hours. Now each claim needs a dated source record.
3. **A snippet has no room for conditions.** If a fact needs a condition ("48–72 h from PO, subject to documents and approvals"), don't put it in a title or meta description. Use a fact that's true without conditions ("24 h response to complete RFQs").
4. **Tests beat reviews.** Word floors, FAQ counts, EN/AR parity and the banned-claims scan caught more than any manual review did.
5. **Crawl the local build.** A production crawl costs real hosting quota.
6. **Clean on-site ≠ ranking.** Once the site passed every check, commercial queries were still on page 2–5. Competitors win with reviews, directory listings, vendor numbers and years of links. Start Google Business Profile, reviews and NAP consistency in week 1, in parallel with the site work.
7. **Off-site text outlives site text.** LinkedIn "About", Facebook, directories and cached snippets kept repeating removed claims. Audit every profile the moment the site's facts change.
8. **Job seekers are not buyers.** Trade-name searches are mostly job seekers. Keep the page for buyers, add one clear "we don't accept CVs" line, and filter those queries out of reporting.
9. **Don't re-edit before re-measuring.** Titles changed on 25–27 Sep; the next CTR review is 6 weeks later. Changing again early destroys attribution.
10. **Verify findings before fixing them.** Several audit findings turned out wrong when checked against the code ("corrected findings" in the scorecard). Always confirm in the rendered HTML.

## 5. Where the original files live (gulf-orbit repo)

| Topic | File |
|---|---|
| Source of truth | `docs/seo/business-goals.md` |
| Plan of record | `docs/seo/MASTER-PLAN.md` |
| Content clusters | `docs/seo/content-plan.md` |
| Audit examples | `docs/seo/audit-2026-09-30.md`, `docs/seo/page-scorecard-2026-09-29.md` |
| AI visibility | `docs/seo/ai-visibility-2026-09-25.md`, `docs/seo/ai-prompt-set.md` |
| Off-site plan | `docs/plan/README.md`, `docs/plan/08-gbp-and-social-growth.md` |
| Approved wording in code | `lib/claims.ts` |
| Banned phrases | `scripts/banned-claims.mjs` |
| Crawl gate | `scripts/seo-crawl.mjs` |
| Content guard tests | `test/trades.test.mjs`, `test/locations.test.mjs`, `test/service-city.test.mjs`, `test/industries.test.mjs` |
| AI facts file | `public/llms.txt` |
