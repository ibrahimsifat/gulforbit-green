# Gulf Orbit Green: master plan (zero to clients)

**Plan of record, 2026-12-20.** Facts and owner decisions: [`business-goals.md`](./business-goals.md) (wins on conflict).
Research behind this plan: [`../research/market-and-competitors.md`](../research/market-and-competitors.md).
Method: the Gulf Orbit SEO growth playbook (`/Users/IbrahimSifat1/projects/gulf-orbit/seo-growth-playbook`).

**Goal:** more qualified WhatsApp/phone quote requests from contractors and businesses for plant, tree and palm
supply, planting, landscaping and irrigation, starting in Riyadh.

**One lesson from Gulf Orbit that shapes everything here:** a clean site alone left commercial queries on
pages 2–5. Off-site work (Google Business Profile, reviews, Haraj, directories, video) starts in **week 1**, in
parallel with the website, not after it.

---

## Part A. Strategy

### A1. Positioning

> **For contractors and businesses in Riyadh and beyond: one supplier for plants, trees and palms, planting,
> landscaping and irrigation, from our nursery stock to your site.**

- Compete on the **project/contractor** SERP ("توريد … للمشاريع"), where incumbents are small and thin, not on the
  crowded villa-garden SERP ("تنسيق حدائق منزلية").
- Sell on **specifications and proof** (species, size, container, real nursery photos), never superlatives.
- Arabic first; English for international contractors and procurement teams.

### A2. Buyers and what they need from the site

| Buyer | Trigger | Needs to see | Converts by |
|---|---|---|---|
| Main contractor (landscape package) | BOQ with plant schedule | Species, sizes, quantities, delivery dates, can you plant + irrigate | WhatsApp the BOQ |
| Landscape sub-contractor | Short of stock for a job | Availability, sizes, wholesale, delivery | WhatsApp / call |
| Developer / compound / facility manager | New project or re-greening | Full package incl. irrigation, maintenance | Quote request |
| Hotels, schools, mosques, offices | Seasonal refresh | Plant supply + planting | WhatsApp |

### A3. Services (the money pages)

| # | Service (AR) | Service (EN) | Slug | Primary query |
|---|---|---|---|---|
| S1 | توريد الشتلات والنباتات | Seedling & plant supply | `plant-supply` | توريد شتلات الرياض |
| S2 | توريد الأشجار للمشاريع | Tree supply for projects | `tree-supply` | توريد اشجار للمشاريع |
| S3 | توريد النخيل | Palm supply | `palm-supply` | توريد نخيل الرياض |
| S4 | زراعة الأشجار والنخيل | Tree & palm planting | `tree-planting` | زراعة اشجار للمشاريع / شركة تشجير |
| S5 | تنسيق الحدائق للمشاريع | Project landscaping | `landscaping` | تنسيق حدائق للمشاريع / مقاول لاندسكيب |
| S6 | تركيب شبكات الري | Irrigation installation | `irrigation` | تركيب شبكات ري الرياض |
| S7 (Q7) | صيانة الحدائق والمسطحات | Landscape maintenance | `maintenance` | only if CONFIRMED |

### A4. Site architecture (information architecture)

```
/                         Home: answer-first, services, nursery proof, process, coverage, FAQ, WhatsApp
/services                 Hub
/services/<6 slugs>       Money pages (S1–S6)
/trees                    Catalogue hub: shade, flowering, fruit & citrus, palms, shrubs & ground cover
/trees/<species>          One page per species IN STOCK (after Q5)          [phase 2]
/nursery                  Our nursery: photos, how stock is grown, grow bags vs pots (after Q2)
/request-quote            What to send (BOQ checklist) + WhatsApp + call
/projects                 Only confirmed projects (after Q10)                [phase 3]
/locations/<city>         Only real coverage (after Q6)                      [phase 3]
/blog, /blog/<slug>       Buyer guides                                       [phase 2]
/faq, /about, /contact, /privacy-policy, /terms
/en/...                   English mirror of everything above
```

Max click depth 3. Every page links to `/request-quote` and WhatsApp. Every service page links to 2+ related
services, the catalogue and 1–2 guides.

### A5. Page standards (enforced by tests, from the playbook)

| Page type | AR unique words | EN | Must have |
|---|---|---|---|
| Home | ~800 | ~900 | Direct answer in first 60 words, 6 services, nursery proof, process, FAQ (6) |
| Service | ≥ 600 | ≥ 700 | Answer snippet, what's included, who it's for, specs to send, process, 6 FAQs, Service + FAQPage schema, related services |
| Species | ≥ 450 | ≥ 500 | Answer snippet, quick-facts table (water need, height, use, sun), sizes we supply, how to inspect on delivery, 4 FAQs |
| Guide (blog) | 900–1,800 | | Answer first, one table, 3–5 FAQs, links to 1 service + 1 species + request page |
| Location | ≥ 700 | ≥ 800 | 150+ words truly about that city; honest delivery statement |

## Part B. Master plan: phases from zero

Phases 0–2 block publishing. After that, on-site and off-site run in parallel.

| Phase | What | Exit criteria | When |
|---|---|---|---|
| **0. Evidence** | Owner answers Q1–Q13 in business-goals.md; NAP fixed in `config/company.ts` | No CONFIRM left on pages that go live | Week 1 |
| **1. Foundation (done in this session, v0)** | Next.js bilingual site, SEO library, schema, sitemap, robots, llms.txt, banned-claims guard, 6 service pages, request page | Build passes; tests green | Week 1 |
| **2. Launch** | Domain on Cloudflare, deploy, Search Console + Bing + GA4, submit sitemap, IndexNow | Site indexed; baseline recorded | Week 2 |
| **3. Off-site authority** | Google Business Profile, Haraj, directories, social, reviews | GBP verified; 5 citations | Weeks 1–4 (parallel) |
| **4. Catalogue** | Species pages for stock (after Q5), nursery page, real photo captions | 20+ species pages at standard | Weeks 3–6 |
| **5. Content clusters** | 2–4 guides a month (sub-plan C) | 8 guides by week 12 | Weeks 4–12 |
| **6. Proof** | Projects, before/after, videos (only confirmed) | 3 project entries | When available |
| **7. Expansion** | Location pages for confirmed cities; service × city pages where demand shows in Search Console | Only with GSC evidence | Month 3+ |
| **8. Routines** | Weekly lead log, monthly GSC + GBP review, quarterly audit | Running | Forever |

## Part C. Sub-plans

### C1. Technical SEO (built into v0)

- [x] Arabic default unprefixed, `/en` prefix; reciprocal hreflang `ar`, `ar-SA`, `en`, `en-SA`, `x-default` → Arabic
- [x] Canonical on every page, no trailing slash; titles ≤ 60 chars, descriptions 120–155 (trimmed at clause)
- [x] One entity graph (`Organization` + `LocalBusiness`/`HomeAndConstructionBusiness`) with stable `@id`; other pages reference it
- [x] `Service`, `FAQPage`, `BreadcrumbList` schema on service pages; FAQs visible on the page
- [x] `robots.ts` allows search and AI crawlers; `sitemap.ts`; `llms.txt` with approved facts only
- [x] Banned-claims scanner as a test over all copy
- [x] Static export (fast, cheap), images converted to WebP and resized
- [ ] After launch: Search Console domain property, Bing Webmaster (import from GSC), IndexNow key, GA4 with WhatsApp-click event
- [ ] Core Web Vitals check on mobile (target LCP < 2.5 s, CLS < 0.1)

### C2. Conversion (WhatsApp-first)

1. Floating WhatsApp button + mobile bottom bar (WhatsApp / call) on every page.
2. Every WhatsApp link carries context: `مرحباً، أطلب عرض سعر: توريد أشجار للمشاريع — من صفحة …`.
3. `/request-quote` tells buyers exactly what to send: BOQ or species list, sizes, quantities, site location, date.
4. GA4 events: `whatsapp_click` and `phone_click` with `page_path` and `service`.
5. **Lead log** (Google Sheet): date, source page, service, city, quantity, quoted (Y/N), won (Y/N), value.
6. Later: a short web form posting to the Worker → email + WhatsApp notification (needs Q4 email).

### C3. Content plan (first 12 guides, highest buyer intent first)

| # | Guide (AR title) | Query it targets | Sends to |
|---|---|---|---|
| 1 | أفضل أشجار الظل للمشاريع في الرياض: دليل اختيار حسب الماء والحجم | افضل اشجار ظل الرياض | S2 tree supply |
| 2 | كيف تستلم الأشجار في الموقع: قائمة فحص للمقاول | فحص الاشجار عند الاستلام | S2, request |
| 3 | الأشجار المحلية التي تتحمل حرارة الرياض (سدر، غاف، طلح، سمر…) | اشجار تتحمل الحرارة | S2, species |
| 4 | أنواع النخيل للمشاريع: واشنطونيا، نخيل الزينة، والفروق في الحجم والماء | انواع نخيل الزينة | S3 |
| 5 | الري بالتنقيط أم الرشاشات للمشاريع؟ مقارنة التكلفة والماء | ري بالتنقيط ام رشاشات | S6 |
| 6 | الزراعة في الصيف في الرياض: كيف تقلل خسارة الأشجار | زراعة الاشجار في الصيف | S4 |
| 7 | أكياس الزراعة أم الأحواض البلاستيكية: أيهما أفضل لنقل الأشجار؟ | اكياس زراعة الاشجار | S2, nursery |
| 8 | كيف تكتب جدول كميات النباتات (BOQ) لطلب عرض سعر دقيق | جدول كميات تنسيق | request |
| 9 | الأشجار المقيدة في مشاريع الرياض: ما الذي تسأل عنه قبل الطلب (after verifying official text) | الاشجار الممنوعة في الرياض | S2 |
| 10 | تكلفة تشجير المشاريع: ما الذي يحدد السعر (no prices) | تكلفة زراعة اشجار | S4, request |
| 11 | أشجار الزينة المزهرة للمداخل والشوارع (تيكوما، بونسيانا، جاكرندا…) | اشجار مزهرة | S2, species |
| 12 | أشجار الحمضيات للمشاريع والمجمعات | اشجار ليمون للبيع | S1, species |

Rules: answer in the first 60 words, one table, 3–5 FAQs, no prices, no unverified regulation, link to one
service + one species + `/request-quote`. Arabic written first; English adapted, not translated.

### C4. Off-site authority (start week 1)

| Week | Action |
|---|---|
| 1 | **Google Business Profile** at the confirmed address (Q2/Q3). Category: "Plant nursery" or "Landscaper"/"Tree service" (pick the primary that matches the address). Same NAP as the site. 20+ real nursery photos, the 5 videos |
| 1 | **Haraj** listings: one per product family (shade trees, palms, citrus, irrigation), honest titles, link to the site with UTM |
| 2 | Bing Places (import GBP), Apple Business Connect |
| 2 | Social: Instagram + TikTok + YouTube nursery walk-throughs (the 5 videos are ready); LinkedIn company page aimed at contractors |
| 2–4 | Directories: Saudi business directories, YouMats (has a landscaping category ranking in EN), contractor platforms (Etimad suppliers if eligible: CONFIRM) |
| 3+ | **Reviews programme:** ask every delivered client for a Google review with a short link; reply to every review |
| 4+ | Outreach to "top landscaping/nursery companies in Riyadh" list articles for inclusion (no paid links) |
| ongoing | Weekly GBP post (new stock photo + species + "request a quote") |

Never: fake reviews, paid links, duplicate GBP listings, keyword-stuffed business names.

### C5. Paid search (optional accelerator, REC)

Search Console data takes 2–3 months. A small Google Ads campaign (Arabic, Riyadh, exact/phrase match on
"توريد اشجار للمشاريع", "توريد نخيل", "تركيب شبكات ري", "مشاتل جملة") sending to the matching service page
gives real query data and leads in week 2. Use the negative list from the research file.

### C6. Measurement

| Tier | Metric | Tool |
|---|---|---|
| Visibility | Impressions, clicks, average position for the 10 priority queries | Search Console |
| Local | GBP views, calls, direction requests, WhatsApp clicks | GBP Insights |
| Engagement | `whatsapp_click`, `phone_click` by page | GA4 |
| Qualification | Requests with species + qty + site + date | Lead log |
| Revenue | Quotes issued, orders won, value by landing page | Lead log |

## Part D. 90-day calendar

| Weeks | Website | Off-site | Measurement |
|---|---|---|---|
| 1 | Owner answers Q1–Q13; finalise NAP; review v0 copy | GBP created; Haraj listings | — |
| 2 | Deploy to gulforbitgreen.com; nursery page with photos | Social accounts; videos posted | GSC, Bing, GA4 connected; baseline |
| 3–4 | Species pages for top 10 stock species; guides 1–2 | Bing Places; 3–5 directories; reviews ask starts | Lead log starts |
| 5–8 | 10 more species; guides 3–6; FAQ hub | Weekly GBP posts; LinkedIn posts | Monthly review #1 |
| 9–12 | Guides 7–8; projects page if evidence; location pages if Q6 | List-article outreach; 15 citations | Monthly review #2; 90-day review |

## Part E. Guardrails (non-negotiable)

1. No claim without evidence (certifications, clients, years, sizes of nursery, numbers of trees, government work).
2. No prices on the site. No "guarantee" without a written term (Q7).
3. No page for a species, service or city we can't actually supply.
4. No competitor brand names in titles, headings or copy.
5. Arabic is researched, not translated; English is adapted.
6. Every commercial page's primary CTA is WhatsApp with context, plus `/request-quote`.
7. Photos are real; captions say only what the photo shows.
8. Change one thing per page, then wait 4–6 weeks before judging rankings.

## Part F. Recommendations and advice (product/marketing)

1. **Answer Q2 first.** "Our nursery" with a map pin is the single strongest trust and local-SEO asset. If the stock is sourced from partner nurseries, say "supplied from nurseries in Riyadh" and build the GBP at the office.
2. **Get a business email on the domain** (info@gulforbitgreen.com). Contractors' procurement teams distrust Gmail addresses.
3. **Make a 1-page PDF company profile + stock list** (AR/EN) that the WhatsApp reply can send instantly. Competitors (Rwdah, NAP) use these.
4. **Photograph stock with a measuring pole** (height and container visible). This is what contractors check, and it makes species pages genuinely useful.
5. **Tag and video every large order before loading.** It cuts disputes and becomes content (with client permission).
6. **Reply to WhatsApp within the hour in working time** and log the source. Speed of reply is the cheapest conversion lever.
7. **Register as a supplier** with the big landscape contractors and on government procurement where eligible; that is where volume orders come from.
8. **Seasonality:** Oct–Mar is the main planting season in Riyadh (HYPOTHESIS, matches industry practice). Push content and ads from September.
9. **Cross-link with gulforbit.sa** (if Q11 is yes): same contractor audience; one line on each site, no duplicate content.
