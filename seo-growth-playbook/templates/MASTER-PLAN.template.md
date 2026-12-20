# {{Brand}}: Master growth plan

**Plan of record, updated {{YYYY-MM-DD}}.** Facts and owner decisions live in
[`business-goals.md`](./business-goals.md); if they disagree, business-goals wins.

**Goal:** {{more qualified requests and won contracts for X in Y}}.

**The test for any task:** does it help a {{buyer}} find {{Brand}}, understand what it genuinely
supplies, and send an actionable request for work it can fulfil? If not, it does not proceed.

---

## 1. Where the site stands (counted from the code, {{date}})

| Asset | Count | Source |
|---|---|---|
| Service pages | | `lib/services-data.ts` |
| Product/item pages (documented / published) | / | `content/…` |
| Location pages | | `content/locations/` |
| Service × city pages | | `content/service-city/` |
| Industry pages | | `content/industries/` |
| Articles | | `lib/blog/posts/` |
| Offices / Business Profiles | | `config/company.ts` |

**Done:** {{one paragraph of shipped foundations}}

## 2. Owner decisions that shape the plan

| Decision | Effect on the plan |
|---|---|
| | |

## 3. What comes next

### 3.1 Off-site presence
1. Google Business Profiles: {{…}}
2. LinkedIn: {{…}}
3. Directories and list pages that AI answers cite: identical NAP everywhere
4. Video once real footage exists
5. {{Q&A, small}}

No paid links, PBNs, directory spam or duplicate profiles.

### 3.2 Content: ~{{2}} articles a month where Search Console shows demand

| Priority | Article | Sends to | Evidence of demand |
|---|---|---|---|
| 1 | | | |

Rules: cost articles explain structure, never rates. Every article links to one service, one item
and the request page, and passes `banned-claims.mjs`.

### 3.3 Monthly routine
See `playbook/07-routines/monthly-routine.md`.

### 3.4 Later, only when the owner supplies evidence
- Real anonymised case study → `/case-studies`
- {{faster delivery / capacity / guarantee}} → add to business-goals first, then `lib/claims.ts`
- New locations → only with place-specific facts and a clear buyer need

## 4. Content standards (enforced by tests)

| Page type | {{L1}} unique words | {{L2}} unique words | Also required | Test |
|---|---|---|---|---|
| Product/item | ≥ 700 | ≥ 600 | 3–4 sections, 6 FAQs (≥ 2 specific), ≥ 4 buyer checks, same counts per language, title ≤ 60, description 120–155 | `test/…` |
| Location | ≥ 850 | ≥ 700 | ≥ 150 words of the place's own text | |
| Service × city | ≥ 700 | ≥ 600 | ≥ 4 sections, 6 FAQs, ≥ 4 checklist items, ≥ 5 items linked; not a reworded location page | |
| Industry | ≥ 1,100 | ≥ 900 | Composition table links every item | |
| Article | — | — | Answer in first 60 words, one table, 3–5 FAQs, service + item + request links | review |

## 5. Guardrails: non-negotiable

1. Never claim a certification, client, project, headcount, partnership, registration or government relationship that a company document does not evidence.
2. Never publish a promise operations can't keep; conditional facts always carry their condition, and never appear in snippets.
3. One number per claim, one source: `lib/claims.ts` and `business-goals.md`.
4. Every page is written for the buyer, never {{the audience to deflect}}.
5. No page for an offering the business can't supply or a market it can't serve.
6. No published rates.
7. Illustrative examples stay labelled illustrative.
8. No paid links, PBNs or directory spam.
9. Never target competitor or namesake brand names.
10. {{Second language}} is researched, not translated.
