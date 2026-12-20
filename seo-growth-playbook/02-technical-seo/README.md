# Technical SEO: standards and reusable code

- [`checklist.md`](./checklist.md): the standards, one checkbox each.
- [`code/`](./code/): working code from gulforbit.sa, generalised. Written for **Next.js App Router
  + TypeScript + next-intl**, but the scripts (`scripts/*.mjs`) are plain Node 22 and work against
  any site that serves a `sitemap.xml`.

## What each file does

| File (in `code/`) | Copy to | Purpose |
|---|---|---|
| `config/company.example.ts` | `config/company.ts` | Single source of NAP, legal name, registration number, profiles. Everything else imports it |
| `lib/claims.ts` | `lib/claims.ts` | Approved facts in every language, the only wording allowed. `fact("key", locale)` |
| `lib/meta.ts` | `lib/meta.ts` | `toMetaDescription()` trims at sentence/clause boundaries (Latin + Arabic); `fitTitle()` |
| `lib/json-ld.ts` | `lib/json-ld.ts` | Safe JSON-LD serialising; strips inline markdown |
| `lib/seo/*.ts` | `lib/seo/` | Canonical/localized URLs, hreflang alternates, the metadata builder, entity `@id`s, breadcrumbs |
| `app/robots.ts` | `app/robots.ts` | Allows search + AI crawlers, lists sitemaps |
| `app/sitemap.example.ts` | `app/sitemap.ts` | Every page × locale, with alternates and git-based `lastmod` |
| `proxy.ts` | `proxy.ts` (Next 16) / `middleware.ts` (Next ≤ 15) | Lowercase 308 redirect + next-intl |
| `scripts/seo-crawl.mjs` | `scripts/` | **The release gate.** Crawls every sitemap URL; fails on SEO regressions and banned claims |
| `scripts/banned-claims.mjs` | `scripts/` | Regex list of phrases that must never render |
| `scripts/content-dates.mjs` | `scripts/` | Writes `lib/content-dates.json` (per-page `lastmod` from git) |
| `scripts/indexnow.mjs` | `scripts/` | Pushes URLs to IndexNow after a deploy |
| `test/content-guard.test.mjs` | `test/` | Template guard test: word floors, FAQs, sections, EN/AR parity, meta lengths, banned claims |
| `.github/workflows/seo-crawl.yml` | `.github/workflows/` | Runs the crawl on every successful Vercel deployment |

## Install (Next.js)

```bash
# 1. copy the files listed above, then replace every {{PLACEHOLDER}} and example value
grep -rn "{{" config lib app scripts test proxy.ts

# 2. package.json scripts
#   "test":         "node --experimental-strip-types --test test/*.test.mjs"
#   "seo:crawl":    "node scripts/seo-crawl.mjs"
#   "seo:dates":    "node scripts/content-dates.mjs"
#   "seo:indexnow": "node scripts/indexnow.mjs"

# 3. first run
pnpm seo:dates
pnpm build && PORT=3456 pnpm start &
node scripts/seo-crawl.mjs http://localhost:3456
```

Tests that import `.ts` files with the `@/` alias need a tiny loader; copy `test/register.mjs` and
`test/loader.mjs` from the gulf-orbit repo, or use `tsx --test`.

## Other stacks

- **Astro / Nuxt / SvelteKit / WordPress:** keep `scripts/*.mjs` as they are (they only need the built site and its sitemap). Re-create `claims`, `meta` and the metadata builder in the framework's idiom. The standards in `checklist.md` don't change.
- **No build step (static HTML):** run `seo-crawl.mjs` against a local static server.

## The crawl gate in one paragraph

`seo-crawl.mjs` reads `sitemap.xml`, fetches every URL (8 at a time), and **fails** on: non-200,
missing/incorrect canonical, noindex in sitemap, not exactly one `<h1>`, wrong `lang`/`dir` for the
locale, missing title or description, duplicate titles, missing or non-reciprocal hreflang, JSON-LD
that doesn't parse, Organization without `@id`, any banned claim in visible text + title +
description + JSON-LD, conditional claims published without their condition, and too much
untranslated text on a translated page. It **warns** on pages with fewer than 3 inbound internal
links. Exit code 1 blocks the release.
