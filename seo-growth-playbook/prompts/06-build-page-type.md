# 06: Build (or upgrade) a page type

Replace `{{TYPE}}` with products / trades / locations / industries / service-city.

```
Build the {{TYPE}} page type to the standard in seo-growth-playbook/03-content-system/page-types.md
and the floors in docs/seo/MASTER-PLAN.md §4. Facts come ONLY from docs/seo/business-goals.md via
lib/claims.ts.

Phase 0 (structure, no copy changes):
- Move {{TYPE}} content to one file per entity: content/{{TYPE}}/<group?>/<slug>.ts, with
  define.ts (type with every language side by side, status stub|draft|published) and registry.ts.
  Keep the public API in lib/*-data.ts as a thin wrapper so renderers don't change.
- Add a guard test from seo-growth-playbook/02-technical-seo/code/test/content-guard.test.mjs:
  registration, EN/L2 parity, unique-word floors, FAQ count, sections, buyer checks, meta lengths,
  banned claims, valid cross-links.
- Add per-file sections to scripts/content-dates.mjs.
- Tests + build + crawl must be green before any copy work.

Phase 1 (blocks): add the renderer blocks the standard needs (answer snippet under H1, quick
facts table, buyer checks, crew/usage shape, request checklist, related guides, works-with links,
CTA with context pre-filled, "Updated" date + WebPage dateModified).

Phase 2+ (copy), in batches of ~7–10 pages, highest Search Console demand first:
- Answer first (40–60 words). Real buyer questions for FAQs. Concrete tasks, not adjectives.
- Second language written natively using the glossary, not translated.
- No invented facts, no rates, no client names. Anything you'd like to say but can't evidence →
  list it as an owner question instead.
- Each batch: tests, seo:dates, local build, crawl. Show me a summary table per batch
  (slug, EN/L2 unique words, FAQs, sections, meta lengths).

Don't publish (status: published) a page until it passes the test. Don't commit until I say so.
```
