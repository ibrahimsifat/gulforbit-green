# Lessons learned

Real mistakes and near-misses from the Gulf Orbit build, each with the rule it produced. Read
before starting; re-read before any big content batch.

---

## Claims and evidence

| What happened | Rule it produced |
|---|---|
| Owner verbally confirmed giga-project history (NEOM, Red Sea, Qiddiya); it was published, then withdrawn 2 days later | **Nothing goes live on a verbal confirmation.** Each claim needs a dated record, an owner and a scope. Withdrawn phrasing goes on the banned list immediately |
| 49 meta descriptions said "48–72 h from PO" without "subject to worker documents and site approvals" | **Conditional facts don't go in snippets.** Use an unconditional fact there instead. Added a crawl check that fails titles/descriptions with the number but not the condition |
| "Screened" and "vetted" workers appeared in copy; owner later said there is no screening record | Ask about the **process record**, not just the process. Add every adjective the owner can't evidence to the banned list |
| Workers were supplied to contractors *on* a big brand's projects; copy drifted towards "for {{BRAND}}" | Use relationship-exact wording ("to contractors working on…") plus a disclosure line, and ban the drift phrasing ("partner", "approved", "for {{BRAND}}") |
| LinkedIn "About" still said "fully compliant", a wrong legal name and founding year | **Off-site profiles are part of the claims audit.** They're in `sameAs`, so engines treat them as the same entity's statements |
| Email templates still signed off "Premier Manpower Solutions" | Grep *everything*, including emails, PDFs and downloads, not just pages |
| AI answers repeated removed claims for weeks | Request re-indexing of key pages (GSC URL Inspection, IndexNow) right after a purge |

## Technical

| What happened | Rule |
|---|---|
| Frequent production crawls used 726K of the 1M monthly Vercel ISR read units | **Crawl the local build** (`build && start`, then crawl localhost). Production at most once per deploy |
| Sitemap `lastmod` was the build time, so it changed on every deploy (Google ignores that) | Derive `lastmod` per page from **git history of the files that render it** (`content-dates.mjs`); leave shared chrome out |
| Mixed-case URLs (`/About`) returned 200 or 307 | Permanent (308) redirect to lowercase in middleware |
| Long `answerSnippet`s reused as meta descriptions were truncated mid-sentence on 67 of 140 pages | Separate meta description, trimmed at a sentence/clause boundary (`toMetaDescription`), 120–155 chars, enforced by tests |
| Titles over 60 characters after the " \| Brand" suffix | Metadata builder drops the brand suffix when it would push past 60 |
| Markdown links from page copy leaked into JSON-LD | Strip inline markdown before emitting schema |
| A differently shaped Organization node on every template | One entity graph on company pages only; everything else references it by `@id` |
| Rewriting the Arabic hero sentence caused layout shift of 0.24–0.60 | Test copy changes above the fold for CLS at several widths **with both the fallback and the web font** |
| Legal pages and the HTML sitemap were "Crawled – currently not indexed" | Keep boilerplate pages out of the XML sitemap; link them from the footer only |
| A CTA pointed at `#blog-contact-form`, which didn't exist on that page | Test anchors, not just links |

## Content

| What happened | Rule |
|---|---|
| An audit said "trade intros don't say we supply the trade"; in fact a visible direct-answer block did | **Verify every audit finding in the rendered HTML before fixing it.** Record "corrected findings" in the report |
| An audit said service × city pages had no word floor; a floor existed but was low | Same: check the tests before adding one |
| SEO tools suggested a 2,000-word target | Don't pad. Depth = buyer facts, tables, checks. Word floors are per type, on unique words only |
| 16 scaffolding posts in one cluster; several got ~0 impressions | A saturated cluster gets **maintained and interlinked**, not extended. Consolidate near-zero posts into the strongest page with a 301 after re-measuring |
| Trade-name queries ("scaffolder", "pipe fitter") were mostly job seekers | Keep the page for buyers, add a "we don't accept CVs" note, filter job terms out of reporting |
| A SEO tool suggested competitor names as keywords | Never target competitor or namesake brands in titles, H1s, descriptions or body copy |
| Arabic pages translated from English used terms nobody searches | **Research Arabic separately.** Regulatory topics were written Arabic-first. Keep English trade terms (6G, TIG, HSE) in Arabic text where that's what people type |
| An Arabic word for "rental" next to "workers" implied a separately licensed activity | Keep a bilingual glossary with a "never use" column; treat EN/AR term mismatch as a defect |
| Two pages (`/locations/jubail` and `/locations/jubail-industrial-city`) targeted the same query | Before adding a location, check for cannibalisation; one query, one owning page |

## Process

| What happened | Rule |
|---|---|
| Many audit/research docs piled up and contradicted each other | Prune to **two** governing docs (source of truth + plan of record). Old ones live in git history |
| Titles changed on 25–27 Sep; the temptation was to change them again on 29 Sep | Change one page per query, then **wait 4–6 weeks** before judging. Record the change date |
| Growth was blocked on owner answers (phone number, map pin, named reviewer) | Keep a numbered **owner questions** list in every audit, and a "pending evidence" list in business-goals |
| Web search from the US ≠ Saudi results | Label geo-limited research as a proxy; confirm intent in a local incognito browser |
| Clean on-site, still page 2–5 for "company in <city>" | Plan the off-site work from week 1 |
