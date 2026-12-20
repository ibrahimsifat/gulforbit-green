# Technical SEO standards

Every item here was implemented and verified on gulforbit.sa. Each has a code file in
[`code/`](./code/) or a check in the crawl gate. Mark each one off per project.

---

## 1. Rendering and crawlability

- [ ] **Static/server rendering.** H1, body text, FAQs and trust facts are in the initial HTML. Nothing important depends on client JS (AI crawlers mostly don't run it).
- [ ] **Don't ship content data to the browser.** Large data files (blog posts, catalogue) stay server-side; client components get only what they render.
- [ ] One `<h1>` per page (crawl gate).
- [ ] `lang` and `dir` correct per locale on `<html>` (crawl gate).
- [ ] No trailing slashes; all internal links match the canonical form.
- [ ] **Lowercase URLs:** mixed-case paths 308-redirect to lowercase (`code/proxy.ts`).
- [ ] Old/duplicate routes 301/308 to their replacement (e.g. `/case-studies` → `/project-scenarios` until real ones exist).
- [ ] `robots.txt` disallows only `/api/` and admin; allows everything else.

## 2. Canonicals and international

- [ ] **Self-referencing canonical** on every indexable page, absolute, HTTPS, no query string or fragment (`lib/seo/urls.ts`).
- [ ] **Reciprocal hreflang** for every language + `x-default`, generated centrally (`lib/seo/alternates.ts`). The crawl checks every target exists and links back.
- [ ] Noindex pages are removed from the hreflang set and the sitemap.
- [ ] Default-locale choice is a business decision (Gulf Orbit: Arabic unprefixed + x-default; English at `/en`). Record it in business-goals and don't change it casually.
- [ ] Translated pages are not duplicates, but each language's metadata is written for how that language searches.

## 3. Sitemap and discovery

- [ ] XML sitemap lists every indexable URL in every locale with `alternates.languages` (`code/app/sitemap.example.ts`).
- [ ] **Real `lastmod`** per page from git history of the files that render it (`code/scripts/content-dates.mjs` → `lib/content-dates.json`). Never the build time.
- [ ] Boilerplate pages (privacy, terms, HTML sitemap) left out of the XML sitemap.
- [ ] Search Console domain property + sitemap submitted; Bing Webmaster Tools (import from GSC) + sitemap.
- [ ] **IndexNow** key file in `public/` and `scripts/indexnow.mjs` run after each deploy with changed URLs (feeds Bing, Yandex, and through Bing, Copilot/ChatGPT search).
- [ ] Video sitemap if you host video.

## 4. Metadata

- [ ] Central builder (`lib/seo/metadata.ts`): title, description, canonical, alternates, Open Graph, Twitter, robots.
- [ ] **Title ≤ 60 characters** including the brand suffix; builder drops the suffix when it would overflow. `fitTitle()` picks the shorter phrasing for long names.
- [ ] **Description 120–155 characters,** hand-written for money pages, otherwise trimmed at a sentence/clause boundary (`lib/meta.ts`, handles Arabic punctuation).
- [ ] No duplicate titles across the site (crawl gate).
- [ ] OG image 1200×630 per page type; unique where possible.
- [ ] `max-image-preview: large`, `max-snippet: -1` in robots meta.

## 5. Structured data

- [ ] **One entity graph** (Organization + office LocalBusiness nodes + WebSite), emitted only on home, about, contact and office pages. Everything else references `{"@id": ORG_ID}` (`lib/seo/entity.ts`). Crawl fails an Organization node without `@id`.
- [ ] Organization has `legalName`, `alternateName` (other scripts/languages), `identifier` (registration number), `foundingDate` (only a defensible one, such as the registration date), `sameAs` (**only verified profiles of this company**), `contactPoint`, `areaServed`, `knowsAbout`, `hasOfferCatalog` (no prices).
- [ ] `BreadcrumbList` on every page.
- [ ] `Service` on service pages; `WebPage` with `dateModified` on content pages; `Article` with `datePublished`/`dateModified` on posts; `ItemList` on catalogue hubs; `DefinedTermSet` on a glossary; `VideoObject` for video.
- [ ] `FAQPage` **only** where the same Q&A is visible on the page.
- [ ] **No review/rating schema** until real reviews exist and are shown.
- [ ] Strip inline markdown from text before it goes into JSON-LD (`lib/json-ld.ts`); escape `<`, `>`, `&`.
- [ ] Validate with the Rich Results Test and validator.schema.org after schema changes.

## 6. AI crawlers and llms.txt

- [ ] `robots.ts` explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, Google-Extended, PerplexityBot, Perplexity-User, ClaudeBot, Claude-SearchBot, anthropic-ai, Applebot-Extended, CCBot.
- [ ] `public/llms.txt` with approved facts, their conditions, what is **not** claimed, non-affiliation line, and links to key pages ([`../templates/llms.txt.template`](../templates/llms.txt.template)). Optional for Google, but cheap and useful.
- [ ] No `noarchive`/`nocache` on indexable pages (they affect Copilot).

## 7. Performance (Core Web Vitals)

Targets: **LCP ≤ 2.5 s, INP < 200 ms, CLS < 0.1** (field data first, lab second).

- [ ] Hero text server-rendered; hero image right-sized (`sizes`, device/image sizes matching the layout), AVIF/WebP, `priority` only on the LCP image.
- [ ] Self-host fonts, subset/trim them, preload the one the current locale needs, `display: swap` or `optional`.
- [ ] Minimal client components; replace heavy UI libs (e.g. a JS select) with native elements.
- [ ] Remove unused code and deps (`knip`).
- [ ] Reserve space for everything above the fold; test copy changes for CLS at 375/768/1024/1280 px with both fonts.
- [ ] Lazy-load below-the-fold forms and embeds.

## 8. Security headers

HSTS (preload), CSP (only the third-party hosts you actually use), `X-Content-Type-Options: nosniff`,
`X-Frame-Options: DENY` / `frame-ancestors 'none'`, `Referrer-Policy: strict-origin-when-cross-origin`,
`Permissions-Policy`. `'unsafe-eval'` in development only.

## 9. Forms and conversion plumbing

- [ ] Honeypot field, reCAPTCHA (or equivalent) verified server-side, IP rate limiting, upload type/size checks.
- [ ] Attribution (UTM, gclid, referrer, landing page) captured on the **first** page of the visit, kept for the session, sent with the lead.
- [ ] Unique form ids when a form appears twice on a page.
- [ ] Never submit the real form from a local environment with live email keys.

## 10. Release gate

- [ ] `pnpm test` (content guards, SEO utilities, claims)
- [ ] `tsc --noEmit`, lint, `knip`
- [ ] `seo:dates` when content changed
- [ ] `build && start`, then `seo-crawl` against **localhost**
- [ ] After deploy: one production crawl (CI `deployment_status`), then IndexNow for changed URLs

See [`../07-routines/release-checklist.md`](../07-routines/release-checklist.md).
