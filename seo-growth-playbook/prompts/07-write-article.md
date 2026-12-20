# 07: Write an article

```
Write the next article from docs/seo/MASTER-PLAN.md §3.2 (or: "{{title}}").

Before writing, answer in chat:
1. Which service page does it send the reader to, and why would they go?
2. What Search Console evidence shows demand (query, impressions, position)? Or say there is none.
3. Does an existing page already own this query? (Check docs/seo/keyword-map.md and the site.)
   If yes, propose improving that page instead.
4. Which approved facts from lib/claims.ts will it use? Anything else it needs is a CONFIRM.
If any answer is weak, stop and tell me.

Then write it (both languages; the regulatory/local ones native-language-first):
- Title = the question in the buyer's words; slug short and stable.
- Direct, complete answer in the first 60 words.
- At least one table or structured list with information a buyer can't easily get elsewhere.
- Structure explained, never rates. Relationship words exact. Conditions attached to facts.
- 3–5 buyer FAQs (visible → FAQPage schema).
- Links: ≥ 1 service, ≥ 1 product/item page, the request page; descriptive anchors.
- Inline request block at the foot with the category pre-selected, plus a link to the full request page.
- Regulatory topic → "Last reviewed <date>" and "general information, not legal/tax advice";
  verify every regulatory statement against the authority's current source and cite it.
- Meta title ≤ 60, description 120–155 with an unconditional fact.
- Update llms.txt guides list if it's a key guide; add a link TO the new article from at least
  one page that already ranks.

Check: banned-claims scan, tests, local build, crawl. Then list the IndexNow URLs to submit after
deploy. Don't commit until I say so.
```
