# 04: Full SEO audit (quarterly)

```
Run a full SEO audit and write it to docs/seo/audit-<today>.md using
seo-growth-playbook/templates/audit-report.template.md.

Read first: docs/seo/business-goals.md, docs/seo/MASTER-PLAN.md, the latest audit and scorecard.

Phase 1: rules check. Look up the CURRENT official guidance (Google Search Central: AI features,
Core Web Vitals, helpful content, hreflang; Bing webmaster guidelines, AI Performance, IndexNow).
Cite URLs. Label each DOCUMENTED, and say for each whether it applies to us. List the tactics you
considered and dropped, with the reason.

Phase 2: measure.
- Build locally and crawl every sitemap URL with scripts/seo-crawl.mjs (local only).
- Extra checks from the crawl: broken and redirecting internal links, max click depth from each
  home page, inbound-link counts, FAQPage vs visible FAQ parity, BreadcrumbList coverage,
  generic anchors, meta description lengths, and every conditional fact in snippets.
- Lighthouse mobile (devtools throttling) on home, one product/item page, one service page.
- Search Console for the last 90 days: totals, top pages, 5 commercial queries' positions.
- Competitors: what you can verify, from where. Be honest about limits (country of search, CAPTCHAs).

Phase 3: fix only what is clearly a defect and within the rules (show me first if it's more
than copy/meta). For each finding, VERIFY it in the rendered HTML before fixing; record
"corrected findings" where the first reading was wrong. Add a guard (test or crawl check) for any
defect class that could come back.

Output: executive summary, page table (group, score, top 3 issues, fix, effort, impact,
evidence), what changed, owner questions, 30/60/90 roadmap (content / off-site / measurement),
measurement plan with a baseline, and an honest gap analysis of what code can't fix.
Label every statement VERIFIED / DOCUMENTED / HYPOTHESIS / CONFIRM. Don't commit until I say so.
```
