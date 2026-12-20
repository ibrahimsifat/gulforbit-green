# Quarterly and annual routines

## Quarterly (half a day)

1. **Full audit** with [`../prompts/04-full-seo-audit.md`](../prompts/04-full-seo-audit.md): local build crawl, Lighthouse on 3 templates, Search Console by page group, rules check against current Google/Bing docs. Output a dated `docs/seo/audit-YYYY-MM-DD.md` with an evidence label on every line.
2. **Page scorecard** by type ([`../templates/page-scorecard.template.md`](../templates/page-scorecard.template.md)); re-score only types whose evidence changed.
3. **Competitive re-run:** the fixed commercial queries in each language from a local IP. Record top 10, which are suppliers vs directories vs job boards, SERP features, AI Overview citations, and what the top results fail to answer. Save as `docs/seo/competitive/YYYY-QN.md`.
4. **Content review:**
   - articles gaining impressions but no clicks → title/meta;
   - page-2 articles → expand + internal links;
   - traffic but no leads → CTA and destination link;
   - ~0 impressions after 90 days → consolidate into the strongest related page with a 301.
5. **Promote or demote** catalogue items by real impressions and leads (stub ↔ published).
6. **Off-site review:** keep/grow/stop each channel by leads produced per hour spent.
7. **Prune docs:** fold finished audits into MASTER-PLAN, delete them (git keeps history).

## Annually

- **Claims re-audit:** every fact in `lib/claims.ts` still true and still evidenced? Every profile and directory still matches?
- **Regulatory content re-review:** each compliance article checked against the current authority position; update the "last reviewed" date.
- Re-confirm owner decisions (default language, service area, what's not claimed).
