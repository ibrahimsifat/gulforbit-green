# Page types and their standards

Each page type has one job, one primary CTA, and a **tested** content floor. Numbers are the ones
Gulf Orbit enforced (EN / AR). Arabic runs 10–15% fewer words for the same content, which is normal.
Adjust per project, but keep them in a test.

"Unique words" = the page's own text, excluding shared blocks (process steps, CTAs, labels, proof
block). A crawl-based check: text inside `<main>` that appears on fewer than 4 pages of the same
language.

---

## Summary table

| Page type | Job | Unique words | Must have | Primary CTA |
|---|---|---|---|---|
| **Home** | Say who we are, what we supply, where, and route each intent | ~1,000 | Direct answer + registration fact in first paragraph; finder (search by product/trade); process; coverage; guides; FAQ | Request a quote |
| **Service** (money page) | Win buyers who know the service | ≥ 700 | Direct answer; what's included; who it's for; linked products/trades; industries; FAQ; `Service` schema | Inline request form for this service |
| **Product / trade / catalogue item** | Win buyers who named exactly what they need | ≥ 700 / 600 | Answer snippet ("{{Brand}} supplies X to…"); 3–4 sections; **6 FAQs (≥ 2 specific)**; **≥ 4 buyer checks** ("how to verify on arrival"); crew/usage shape; quick-facts table; RFQ spec ("what to put in your request"); related guides; works-with items | "Request X" with item pre-filled |
| **Location** | Win "{{offer}} in {{city}}" | ≥ 850 / 700 | ≥ 150 words that are truly about **this** place (industrial areas, site-entry practice, what's built there); honest office vs coverage statement; top items for the city | Request for your {{city}} site; phone |
| **Service × city** | Win "{{service}} {{city}}" | ≥ 700 / 600 | ≥ 4 sections specific to that service **in** that city (not a reworded location page); 6 FAQs; ≥ 4 request-checklist items; ≥ 5 linked items | Inline request, city pre-filled |
| **Industry** | Win buyers who think by sector | ≥ 1,100 / 900 | Crew/solution composition table with every item linked; phases; compliance notes; history line only if evidenced | Request for your {{industry}} project |
| **Blog / guide** | Win research-stage buyers, earn links, feed AI answers | 1,000–2,200 | Direct answer in first 60 words; **one table or structured list** of info not found elsewhere; 3–5 FAQs; links to 1 service + 1 item + request page; "last reviewed" date for regulatory topics | Inline request at foot + link to full request page |
| **Resource (checklist/template)** | Linkable, ungated utility | ≥ 600 / 500 | Short answer; "why each item matters"; table; common mistakes; 3–4 FAQs; downloadable template | Download (ungated), then request |
| **Hub** (services, catalogue, locations, industries, blog) | Route and summarise | 120–200-word intro + list | Intro saying who it's for; 3 "start here" links; `ItemList`/`CollectionPage` | Request a quote |
| **FAQ hub** | One place for every buyer question | — | Answers shared from the pages (single source), `FAQPage` | Request a quote |
| **Glossary** | Define the market's terms in both languages | — | `DefinedTermSet` | — |
| **Trust / compliance / prequalification** | Pass procurement's checks | ~700 | Registration, tax, what documents are available, what is **not** claimed, how to verify us | Download the pack / request |
| **Project experience / case studies** | Proof | — | Only owner-confirmed items, with a disclosure line; case studies only with documents on file | Request a quote |
| **About** | Entity clarity | ~700 | Legal name, registration no. and date, offices, **non-affiliation line for namesakes** | Contact |
| **Contact** | NAP | — | H1 names the offices; office cards link to location pages | Call / WhatsApp / form |
| **Illustrative scenarios** | Show a typical engagement | — | Clearly labelled "illustrative"; never presented as real projects | Request a quote |

## What a strong product/trade page contains (the pattern that scaled to 55 pages)

1. **H1:** "{{Item}} Supply in {{Market}}" (sentence case for the rest; plain names, no marketing H2s).
2. **Answer snippet** (40–60 words, directly under H1): what it is, that we supply it, where, and the one key condition.
3. **Quick facts table:** cards/certifications needed, typical crew, phases, languages.
4. **Responsibilities / what it does on site:** concrete tasks, not adjectives.
5. **3–4 sections** answering the questions a buyer actually has (levels, which one you need, how it's verified).
6. **Buyer checks:** "how to check this on arrival": ≥ 4 practical checks.
7. **Crew shape / works with:** what it's usually requested with → links to those items.
8. **RFQ spec:** exactly what to put in the request for this item.
9. **6 FAQs** (≥ 2 specific to this item), `FAQPage` schema.
10. **Related guides** → 1–3 articles.
11. **CTA** with the item pre-filled in the form and in the WhatsApp message.
12. **"Updated <date>"** from git, and `dateModified` in schema.

## One file per entity

```
content/<type>/
├── define.ts        # the TypeScript type (both languages side by side) + defineX()
├── registry.ts      # imports every file, sets display order
├── <group>/<slug>.ts
└── README.md        # how to add / publish one
```

- Both languages sit side by side in one file (`en: {...}, ar: {...}`), so a missing translation is a type error, not a silent fallback.
- `status: "stub" | "draft" | "published"`: stubs are listed on hubs but get no page until they meet the standard.
- Each file is its own sitemap `lastmod` section.
- A guard test per type ([`../02-technical-seo/code/test/content-guard.test.mjs`](../02-technical-seo/code/test/content-guard.test.mjs)) enforces the floor.
- Thin wrappers in `lib/*-data.ts` keep the public API stable, so renderers don't change when the storage does.

Worked example: `content/trades/` in the gulf-orbit repo (57 files, `define.ts`, `registry.ts`, `README.md`, `test/trades.test.mjs`).
