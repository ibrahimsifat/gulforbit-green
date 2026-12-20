# Off-site authority playbook

After the site was technically clean (330/330 pages passing), commercial "company in {{city}}"
queries were still on pages 2–5 and AI answers named us 0 times. Competitors were winning on
Google Business Profile category and reviews, directories, vendor numbers and years of links.
**Start this in week 1, in parallel with the site.**

Roles: the business **team** posts, films, submits and asks for reviews. **Claude** drafts copy,
builds UTM links, checks everything against the claims rules, and runs the measurement.

---

## 0. First: the NAP and claims audit of every profile (week 1, blocking)

Open every public profile logged out and compare with `config/company.ts`:

| Check | Google Business Profile(s) | LinkedIn | Facebook | Directories | Site |
|---|---|---|---|---|---|
| Name (exact registered/brand form) | | | | | |
| Phone (one primary number everywhere) | | | | | |
| Address + map pin | | | | | |
| Hours | | | | | |
| Email | | | | | |
| Founding year / type / size | | | | | |
| Banned wording in About/description | | | | | |
| Category | | | | | |
| Website link has UTM | | | | | |

On Gulf Orbit this found two phone numbers in public use, a map pin 7.5 km off, a branch address in
the wrong district, wrong opening hours, a LinkedIn "About" with banned wording, a wrong legal name,
a founding year ten years off, and a GBP category that matched none of the searches buyers make.
**Fix all of it before any growth work.** Put the open questions to the owner as numbered decisions
(D1, D2…) with a deadline.

## 1. Google Business Profile: the main local lever

Ranking = relevance (category, services, description, posts) + distance (fixed) + prominence
(reviews, citations, links, activity).

**Week 1 setup**
- [ ] **Primary category = what the map results for your target query use.** Search the query, open the top 3 listings, copy their category. (Gulf Orbit was "Construction company"; the pack for "scaffolding company Jubail" was all "Scaffolding rental service".)
- [ ] Secondary categories: only ones the business really does.
- [ ] Name exactly as on the signage/documents. **No keywords in the name.**
- [ ] NAP identical to the site; hours identical; pin at the door.
- [ ] Services list (every service line, 1–2 lines each); Products tab (6 cards with photo, "Request a quote", UTM link).
- [ ] Description (750 chars) from approved facts only. Opening date = registration date.
- [ ] Website + appointment links with UTM (`utm_source=google&utm_medium=gbp&utm_campaign=gbp-{{office}}`).
- [ ] 10 real photos per profile (office front with sign, team, work, vehicles). No stock, no client logos without written permission.
- [ ] Baseline screenshot of Performance (calls, website clicks, directions, search terms).
- [ ] Second manager with company email on every profile.
- [ ] Extra locations: **only** if staffed during stated hours, with permanent signage, and able to verify. Never a second profile for the same business.

**Weekly:** one post per profile, 150–300 words, one real photo, UTM button. Different text per office.

**Reviews programme: the biggest single lever**
- Short review link → QR code. Put it in email signatures, invoice emails, printed on job folders.
- Back-catalogue: message every client contact from the last 24 months once, remind once after 5 days, stop.
- Every completed job from now on gets the ask.
- **Ask everyone**, don't filter to happy clients (review gating breaks Google policy). Never reviews from staff/family, never incentives, never copy review text onto the site.
- Reply to every review within 2 working days, in its language.
- Only after real reviews exist and are shown may rating schema be considered.

**Monthly (30 min):** Performance numbers, manual map-rank check from each office's area for 6–8 terms, review count and replies, 3–5 new photos, reject wrong "suggested edits", check `utm_medium=gbp` sessions and leads.

## 2. Bing Places, Apple Business Connect
Import from GBP (Bing Places takes minutes). Both feed assistants (Copilot, Siri/Apple Maps).

## 3. LinkedIn: where B2B buyers are

- Page: exact legal name, founding = registration year, type Privately Held, real size band (owner-confirmed), all offices, specialties, website + custom button with UTM, cover with real photo, second-language version.
- Staff list the company as employer (they're how posts spread).
- Three engines: company page (3 posts/week), owner/sales personal profile (2 posts/week + 15 min/day of useful comments), direct outreach (10–15 personalised connection requests/day to buyers, no pitch in the first message).
- **Content mix:** 40% buyer guides (from your articles), 25% "item of the week" (from the catalogue), 25% from the field (real photos/clips with consent), 10% company facts.
- Formats by reach: document carousels (6–10 slides) → photo + short text → native vertical video → articles.
- Articles are **rewritten summaries** (600–800 words) of site guides, never copies (a copy can outrank the original). One UTM link to the guide, one to the request page.
- Link in the first comment on reach posts; ≤ 3 hashtags; alternate languages.
- If job seekers flood in: one line in About ("we don't accept CVs here"), a pinned post, a saved reply.

## 4. Directories and "top companies" list pages

- 15–20 quality listings, not 200 junk ones. Official chamber/registry directories first, then the national business directories, then industry/regional ones.
- **Priority: the list articles and directories that AI answers already cite** for your prompts (find them in the monthly benchmark).
- One master listing text (EN + second language) pasted word for word everywhere: name, registration no., offices, phone/email/hours, UTM website, 160-char and long description from approved facts.
- Correct category (not a separately licensed activity you don't hold).
- List articles aren't forms: email the editor with checkable facts. No paid placement unless labelled sponsored.
- Logins in the company password manager, never in the repo.

## 5. Short video

- Written site permission; worker consent for identifiable faces; no client logos/plant names/permit boards; correct PPE (or equivalent quality standard) in every frame.
- Vertical 9:16, burned-in captions (native language first), work in the first 2 seconds, end card with name · domain · phone.
- One clip → YouTube Shorts, LinkedIn, Instagram Reels, GBP. Skip platforms without buyers.

## 6. Q&A sites (small, with a stop rule)

Answer **existing** buyer questions only, as yourself ("I work at {{Brand}}"), answer fully first,
one UTM link at the end. 5 answers, then review; stop if no clicks or leads.

## 7. Channel decisions (reuse the reasoning)

| Channel | Gulf Orbit decision | Why |
|---|---|---|
| Google Business Profile | Do, first | Map pack sits above organic for local buyer queries |
| LinkedIn | Do | Buyers are there; pages rank and get cited |
| Directories + list pages | Do | What AI answers cite |
| Short real video | Do (needs footage) | Almost no competitor shows real work |
| Q&A (Quora) | Small, stop rule | Some questions rank; small audience |
| Reddit | Not now | Communities were job seekers and expats |
| Facebook | Keep correct, low effort | It's a citation in `sameAs`; wrong details hurt |
| Blog-comment links, own forum, Medium | No | Low value, spam, wrong audience |
| Multiple GBPs for one business, PBNs, paid links, fake reviews | **Never** | Policy violations; can suspend real profiles |

## 8. UTM rules

All lower case, hyphens, no spaces. `utm_source` = platform, `utm_medium` = channel type,
`utm_campaign` = channel-period, `utm_content` = item.

| Channel | source | medium | campaign |
|---|---|---|---|
| GBP (per office) | google | gbp | gbp-{{office}} |
| LinkedIn page / article / post | linkedin | profile / article / social | company-page / li-articles-{{yyyy-mm}} / li-posts-{{yyyy-mm}} |
| YouTube / Instagram | youtube / instagram | video | shorts-{{yyyy-mm}} / reels-{{yyyy-mm}} |
| Directory | {{site}} | directory | listings-{{yyyy-mm}} |
| Q&A | quora | answer | quora-{{yyyy-mm}} |

Attribution must be captured on the **first** page of the visit and kept for the session so a lead
submitted three pages later is still credited.

## 9. Scorecard (90 days)

| Measure | Baseline | Target |
|---|---|---|
| Public profiles with identical NAP | | all, by end of week 1 |
| GBP primary category matches the target search | | all |
| Google reviews per profile | | +10–15 |
| GBP calls + website clicks + directions | | +50% |
| Map position for 2–3 target terms | | top 10 (top 3 = 6-month goal) |
| Directory/list pages naming us | 0 | ≥ 5 |
| Non-branded AI prompts naming us | | ≥ 1 |
| **Actionable leads with an off-site `utm_source`** | 0 | ≥ 6 per quarter |

Review at 4, 8 and 13 weeks: keep channels that produce leads or clear visibility, stop the rest.
