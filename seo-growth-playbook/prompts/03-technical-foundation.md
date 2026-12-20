# 03: Technical foundation

```
Bring this project up to seo-growth-playbook/02-technical-seo/checklist.md, reusing the code in
seo-growth-playbook/02-technical-seo/code/ where the stack allows (read its README first).

Work in this order and show me the result of each step:
1. config/company.ts as the single source of NAP and identifiers. Replace every duplicated phone,
   address, email and name in the codebase with imports from it.
2. lib/seo/* (urls, alternates, metadata builder, entity ids, breadcrumbs) and lib/meta.ts. Route
   every page's metadata through the builder: self canonical, reciprocal hreflang + x-default,
   title ≤ 60 with the brand suffix dropped when it overflows, description 120–155 trimmed at a
   sentence boundary.
3. One entity graph (Organization + offices + WebSite) on home/about/contact/office pages only;
   everything else references the Organization by @id. BreadcrumbList everywhere. FAQPage only
   where FAQs are visible. No rating schema.
4. robots.ts with the AI crawler allow-list; sitemap with every indexable page × locale,
   alternates, and lastmod from scripts/content-dates.mjs (git history), boilerplate pages left out.
5. Lowercase 308 redirect; check trailing-slash consistency and old-route redirects.
6. public/llms.txt from the template, using ONLY approved facts.
7. scripts/seo-crawl.mjs configured for our locales, with our conditional claims; scripts/
   banned-claims.mjs; package.json scripts; the GitHub workflow for deployments.
8. IndexNow key + script.
9. Core Web Vitals pass: self-hosted trimmed fonts preloaded per locale, right-sized hero image,
   minimal client JS, no data files shipped to the browser. Measure before/after with Lighthouse
   mobile on 3 templates; check CLS at 375/768/1024/1280 px.

Gate: tests pass, tsc clean, lint 0 errors, build OK, and `node scripts/seo-crawl.mjs
http://localhost:<port>` passes on EVERY sitemap URL. Crawl the local build, never production,
unless I ask. Don't commit until I say so.
```
