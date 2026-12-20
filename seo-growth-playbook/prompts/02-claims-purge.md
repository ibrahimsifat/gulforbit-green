# 02: Claims purge

```
Using docs/seo/business-goals.md as the only source of truth, purge every unevidenced or
mis-scoped claim from this project.

1. Search the whole repo, not just pages: components, content files, translation/message files,
   metadata, JSON-LD, email templates, PDFs/downloads text, image alt text, public/llms.txt,
   README-like public files. Also search the rendered HTML of a local build.
2. For each hit, classify it:
   - APPROVED: matches business-goals wording and scope → replace with fact("key", locale) from
     lib/claims.ts so it can never drift.
   - MIS-SCOPED: an approved fact missing its condition, or stronger than approved ("same-day",
     "all", "guaranteed") → rewrite to the approved wording.
   - UNEVIDENCED: not in business-goals → remove, or reword to something true and useful. Add
     the risky phrasing to scripts/banned-claims.mjs.
   - PENDING: in "Pending evidence" → remove for now, note it.
3. Conditional facts must never appear in <title> or meta descriptions. Replace them there with an
   unconditional approved fact.
4. Check every language. A claim removed in one language but not the other is still published.
5. Add/extend a test that scans all content files for BANNED_CLAIMS, and make sure the crawl gate
   scans visible text, title, description and JSON-LD.
6. Give me a table: file:line | old text | new text | classification. List anything you need me
   to confirm (CONFIRM).
7. After I approve: list the off-site places the old claims probably still live (profiles,
   directories, cached snippets) so we can fix those too, and the key URLs to re-index.

Don't commit until I approve.
```
