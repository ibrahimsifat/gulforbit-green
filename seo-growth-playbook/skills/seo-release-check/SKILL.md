---
name: seo-release-check
description: Run the SEO release gate before committing or deploying content or code changes - tests, typecheck, lint, sitemap dates, local production build and the sitemap crawl. Use before any commit that touches pages, content files, metadata, schema, routing or llms.txt, or when the user asks to "check", "verify" or "ship" SEO work.
---

# SEO release check

Run in order. Stop and report at the first failure; fix it, then restart from that step.

```bash
pnpm test
npx tsc --noEmit
pnpm lint
npx knip                       # report new unused files/exports; pre-existing ones are not blockers
pnpm seo:dates                 # only if content changed; include lib/content-dates.json in the commit
pnpm build
PORT=3456 pnpm start &         # wait until it answers on http://localhost:3456
node scripts/seo-crawl.mjs http://localhost:3456
```

(Adapt the commands to the project's package manager and scripts.)

## Rules

- **Always crawl localhost.** Crawl production only when the user asks, at most once per deploy: each production crawl costs hosting quota (Vercel ISR read units).
- **Never submit the real contact/request form locally.** `.env` may hold live email keys.
- Stop the local server afterwards.
- Don't commit or push unless the user said to. If the main branch deploys to production, say so before pushing.

## Then review the diff adversarially

- Any new number, name, superlative or relationship word? Check it against `docs/seo/business-goals.md` (use the seo-guardrails skill).
- Any conditional fact in a title or meta description?
- Both languages changed together, with the same counts of FAQs/sections/checks?
- Above-the-fold copy changed? Warn that CLS should be checked at 375/768/1024/1280 px.
- Title/H1/first paragraph changed on a page? Note the date: it shouldn't change again for 4–6 weeks.

## Report

| Gate | Result |
|---|---|
| tests | n/n |
| tsc | clean / errors |
| lint | 0 errors (n warnings) |
| knip | new findings |
| build | OK / failed |
| crawl | n/n pages, n warnings |

Then list: URLs to submit to IndexNow after deploy (`node scripts/indexnow.mjs <paths>`), and any pages to request indexing for in Search Console.
