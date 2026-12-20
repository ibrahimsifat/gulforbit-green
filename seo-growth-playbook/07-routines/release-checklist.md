# Release checklist (every content or code batch)

```bash
pnpm test                     # content guards, SEO utils, claims, rfq lists
npx tsc --noEmit              # types
pnpm lint                     # 0 errors
npx knip                      # unused files/exports/deps
pnpm seo:dates                # if any content changed; commit lib/content-dates.json
pnpm build
PORT=3456 pnpm start &        # local production build
node scripts/seo-crawl.mjs http://localhost:3456   # ALWAYS pass localhost
```

Then:

1. **Re-read the diff adversarially.** Any new number, name, superlative or relationship word? Is it in `lib/claims.ts` or `business-goals.md`? Any condition dropped? Any title/description with a conditional fact?
2. **Check one changed page of each type in the browser**, both languages, at phone width. Above-the-fold copy changed? Measure CLS.
3. **Never submit the real form locally** if `.env` has live email keys.
4. Commit with a message that says what changed and why (reference the audit item: "P1-1", "Batch C").
5. Push / deploy **only when the owner says so** if the main branch deploys to production.
6. After deploy: CI runs **one** production crawl. Then `node scripts/indexnow.mjs <changed URLs>`.
7. For important pages (or after a claims purge): GSC → URL Inspection → Request indexing.
8. Record the change date for any page whose title/H1/first paragraph changed (quick-wins table), and don't touch it again for 4–6 weeks.
