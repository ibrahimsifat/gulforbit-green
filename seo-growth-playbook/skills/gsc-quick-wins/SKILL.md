---
name: gsc-quick-wins
description: Find and fix Search Console queries that already rank near page one (positions 5-15) by aligning the ranking page's title, H1 and first paragraph with the query and its intent. Use for the monthly SEO routine, or when the user asks how to get more clicks from existing rankings or shares a Search Console export.
---

# Search Console quick wins

Idea: don't write more content, fix three things on the page that already ranks.

## 1. Pull the queries
Search Console → Performance → last 3 months → country = target market → average position on.
Keep rows with **position 5–15 and impressions ≥ 10** (use a connected GSC tool or the user's CSV).

## 2. Filter
Drop: brand queries, namesake companies, competitor names, wrong-audience terms
(`docs/seo/negative-keywords.md`), and anything outside the business scope in
`docs/seo/business-goals.md`.

## 3. For each remaining query
- Which page ranks? Is it the right page? (If `/contact` ranks for a service + city query, the fix is internal links and the right page's copy, not a new page.)
- What else does that page rank for? Don't trade a stronger query for a weaker one.
- Intent: what are the top 10 results (suppliers, directories, job boards, definitions)? Label it HYPOTHESIS if you couldn't check from the target country. If it's mostly job boards or definitions, leave the buyer page as it is.
- When did the page's title/H1/first paragraph last change? If it was within 6 weeks, skip it.

## 4. Pick at most 3 and apply the three checks
1. **First paragraph** answers the searcher immediately (keep the definition as paragraph 2).
2. **Title and H1** both name the query in natural words and agree with each other. Title ≤ 60.
3. **Format** matches the intent Google shows (a supplier page for supplier SERPs).

Plus, where the wrong page ranks: point internal links with the query's anchor text to the right page.

All copy must pass the seo-guardrails skill. Changes above the fold need a CLS check.

## 5. Record and wait
Add a row per query: query | position before | clicks before (90 d) | page | changed on | position after 6 weeks | clicks after.
Change nothing else on that page for 4–6 weeks so movement can be attributed. If it doesn't move,
re-check intent, then look at authority (off-site plan), not more copy.

## Also
Pages with CTR < 2% at positions ≤ 8 that haven't changed in 6 weeks: propose a new title and
meta description (unconditional facts only).
