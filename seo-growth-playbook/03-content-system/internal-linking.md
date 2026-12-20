# Internal linking

Link by **buyer journey**, not by recency. Ask: what would this reader need to read next before
sending a request?

## Architecture

```
Home
 └─ Pillar service page(s)
      ├─ Service A ──┬─ product/trade pages it's delivered through
      │              └─ article cluster A
      ├─ Service B ──┬─ …
      │              └─ article cluster B
      └─ …
 └─ Catalogue hub → group hubs → item pages (works-with links across)
 └─ Locations hub → location pages → items most requested there → service × city pages
 └─ Industries hub → industry pages → composition table → item pages
 └─ Trust / prequalification ← compliance article cluster
 └─ Request page ← EVERY commercial page (deliberately the most linked page on the site)
```

## Six rules

1. Every item page links **up** to its group and its natural service page, and **across** to 2–3 "works with" items (generate these from data, don't hand-write).
2. Every service page links **down** to its key items and **across** to the industries that buy it.
3. Every location page links to the 4–6 items most relevant in that place and to its service × city pages, with city anchor text.
4. Every article links to ≥ 1 service, ≥ 1 item, and the request page.
5. Every industry composition table links each named item to its page.
6. The request page receives a link from every commercial page.

## Checks (crawl-verified on Gulf Orbit)

- Every indexable page has **≥ 3 inbound internal links** (crawl gate warns).
- Max click depth from home ≤ 3.
- 0 broken and 0 redirecting internal links.
- No generic anchors ("click here", "read more"). Use descriptive anchors that match the target's query ("manpower supply in Jubail").
- Contact/office cards link to the location pages with local anchor text (this moved a query off `/contact` onto the right page).
- **No "related articles by date" widget.**

## When a page ranks for the wrong query

Usually the wrong page has more internal links with that anchor. Fix by: pointing links with that
anchor at the right page, making the right page's first paragraph answer the query, and aligning
its title and H1. Don't create a new page.
