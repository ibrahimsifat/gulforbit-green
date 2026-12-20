---
name: seo-content-writer
description: Write or upgrade SEO pages and articles (service, product/trade, location, service-by-city, industry, hub, resource, blog) to the project's tested content standard, bilingual where the site is. Use when asked to write, expand, improve or publish a page or article, or to raise a page type to its word floor.
---

# SEO content writer

## Read first
- `docs/seo/business-goals.md`: facts, glossary, banned words (wins over everything).
- `docs/seo/MASTER-PLAN.md` §4: the floors for each page type; §3.2: the article queue.
- The guard test for the page type in `test/`, which is what "done" means.
- One published sibling of the same type, to match structure and tone.

## Gate before writing (answer in chat; stop if weak)
1. Which service page does this send the reader to, and why would they go?
2. What evidence of demand exists (Search Console query, impressions, position)?
3. Does another page already own this query? (Check `docs/seo/keyword-map.md`.) If so, improve that page.
4. Which approved facts will it use? Anything else becomes an owner question.

## Standard for every page
- **Answer first:** a complete, quotable 40–60-word answer to the page's question directly under the H1, including the supplier sentence ("{{Brand}} supplies X to …").
- H1 = the query in natural words; title and H1 agree; plain sentence-case H2s.
- Sections answer real buyer questions: which variant do I need, how is it verified, what goes in the request.
- **Buyer checks:** how to verify the item/worker on arrival (≥ 4 where the type requires).
- **Tables** for anything comparative.
- **FAQs:** real buyer questions, the count the type requires, ≥ 2 specific to this page; visible → FAQPage schema.
- Links: up to its group/service, across to works-with items, down to items; article → ≥ 1 service, ≥ 1 item, the request page. Descriptive anchors.
- CTA to the request form with context pre-filled (never a generic /contact as the primary).
- Meta title ≤ 60; meta description 120–155, unconditional facts only.
- Every language written natively with the glossary; same number of list items in every language.
- Facts via `fact()`; conditions kept; no rates, client names, counts or superlatives.
- Don't pad to reach a word count: add buyer facts, checks and tables instead.

## Articles also need
- One table/structured list of information the buyer can't easily get elsewhere.
- 3–5 FAQs; inline request block at the foot with the category pre-selected + link to the full request page.
- Regulatory topics: native-language-first, every statement checked against the authority's current source (cite it), "last reviewed" date and a "general information, not legal/tax advice" line.
- A link TO the new article from at least one page that already ranks.

## Finish
Run the guard tests and the seo-release-check skill. Report per page: slug, unique words per
language, FAQs, sections, meta lengths, owner questions raised.
