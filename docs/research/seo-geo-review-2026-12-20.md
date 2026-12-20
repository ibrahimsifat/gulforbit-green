# SEO, AI-search and competitor review (2026-12-20)

Labels: VERIFIED (checked today), DOCUMENTED (official source), REC (recommendation), CONFIRM (owner).

## 1. What Google says (DOCUMENTED, read today)

| Source | What it means for us |
|---|---|
| [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) | **Scaled content abuse:** many pages "generated for the primary purpose of manipulating rankings" are spam, however they're made. Species pages are fine only if each carries real, specific information. **Doorway abuse:** no near-identical city pages. **Keyword stuffing:** no blocks listing cities. **Hidden text:** accordions, tabs and screen-reader text are allowed. **Machine-generated traffic:** no automated Google queries or rank scraping, so research used Bing and manual checks. Also: no attempts to manipulate AI answers |
| [Optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | AI Overviews and AI Mode use the normal index and ranking, so normal SEO is AI SEO. Winners are **first-hand, non-commodity content** (our nursery photos, our process), accurate and updated facts, clear structure, images and video. **Google Business Profile** feeds local AI answers. Pages for every query variation violate the scaled-content policy. Google ignores `llms.txt` (harmless; other AI tools may read it). No need to "chunk" content |

## 2. Search demand (VERIFIED, Bing autosuggest, market ar-SA)

| Seed | Suggestions people type | Owning page |
|---|---|---|
| توريد اشجار | توريد اشجار للمشاريع الرياض | /services/tree-supply |
| توريد شتلات | توريد شتلات الرياض | /services/plant-supply |
| توريد نخيل | توريد نخيل واشنطونيا الرياض | /services/palm-supply + species Washingtonia |
| اشجار ظل | مشاتل جملة الرياض اشجار ظل، **اشجار ظل للسيارات** | /trees (shade filter), guide "shade trees for car parks" |
| شجر / سعر شجرة | **شجرة كونوكاربس سعر جملة**، **سعر شجرة الزيتون في السعودية** | species pages (no prices; "request a quote") |
| شجيرات | **شجيرات دورانتا ليموني**، **شجيرات ريفيت** | species pages: Duranta, Privet |
| نجيل | نجيلة، نجيلة صناعية | new service: natural grass |
| شجرة لسان العصفور | شجرة فيكس لسان العصفور | species page Ash; **CONFIRM** which tree the owner means |
| تنسيق حدائق / شبكات ري / صيانة حدائق | شركة تنسيق حدائق بالرياض، تركيب شبكات ري بالتنقيط الرياض، صيانة حدائق | services; new maintenance service |
| افضل اشجار | افضل اشجار الظل | guide (content plan #1) |

No search volumes yet: OpenSEO has no credits. Top up or use Google Keyword Planner to rank these.

## 3. Why competitors get the clicks (VERIFIED from their pages)

1. **Title = the exact query + city**, brand last (e.g. "توريد أشجار للمشاريع بالرياض | سدر وكونوكاربس وزيتون"). Species names in the title catch species searches.
2. **Species tables on service pages** (Green Growth: species, strengths, best use) and **plant libraries** (Rwdah: trees, shrubs, ground covers, indoor). Buyers search by species.
3. **A broad catalogue:** native trees (Sidr, Ghaf, Samr, Athel), olive, Conocarpus, Poinciana, Ficus, date and Washingtonia palms, shrubs (Arfaj, Dodonaea, Duranta, Privet), ground covers (Sesuvium, Gazania, Aptenia), grass.
4. **More services:** maintenance, tree relocation, grass/turf, soil and fertiliser, sub-contracting.
5. **FAQ schema, inspection checklists, "photos before loading", phased delivery.** We already match these.
6. **Off-site:** Haraj listings, list articles ("أفضل 8 شركات تنسيق حدائق"), map pack (Google Business Profile). This is where most local clicks come from, and the site alone can't win it.

## 4. Changes made from this review

- **Catalogue expanded from 9 to 30 species** across shade/native, flowering, fruit, palms, shrubs, ground covers and grass. The owner confirmed on 2026-12-20 that we carry what competitors carry; sizes are still pending.
- **One page per species** at `/trees/<slug>`, each with species-specific facts, a site tip, an inspection checklist, links to the right service and to similar species. Not one page per query or per city.
- **Four new services:** landscape maintenance, natural grass, tree relocation, soil and fertiliser supply.
- **Contact page enriched:** save-contact card (vCard), WhatsApp QR code, hours table with today highlighted, what happens after you message, contact FAQ, ContactPage schema.
- **Entity and AI signals:** ItemList schema for services and species, `knowsAbout` on the Organization, species `about` linked to their Wikipedia entities, a fuller `llms.txt`, visible "last reviewed" dates.

## 5. Spam-policy self-check of this site (VERIFIED in code)

| Policy | Status |
|---|---|
| Scaled content | Species pages carry unique notes and tips; no city or query-variant pages |
| Doorway | No city pages; coverage is described once, honestly |
| Keyword stuffing | City names appear in sentences, not lists; no keyword blocks in the footer |
| Hidden text | Only accordions, dialogs, mobile menu and screen-reader labels (allowed) |
| Cloaking / sneaky redirects | Static HTML, same for everyone; only a `/ar → /` 301 |
| Link spam | No paid or exchanged links. One footer link to gulforbit.sa (same company, disclosed) |
| Misleading functionality | Every "send" button opens WhatsApp with the message it shows |
| Fake reviews / ratings | None published; no AggregateRating schema |

## 6. Off-site actions only the owner can do (highest impact on clicks)

1. **Google Business Profile** at the nursery pin (category: plant nursery or landscaper), with photos and videos. Ask every client for a review.
2. **Haraj:** one honest listing per product family, linking to the matching page.
3. **Bing Places**, Apple Business Connect, Saudi directories with identical name, phone and hours.
4. **Search Console + Bing Webmaster** on launch day; submit the sitemap; IndexNow on each deploy.
5. Outreach to "top nurseries / landscaping companies in Riyadh" list articles (no paid links).
