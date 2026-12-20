# The 12 principles

These are the rules the whole system rests on. Copy them into the new project's `MASTER-PLAN.md`
guardrails section and adapt the wording, but keep the substance.

---

### 1. One objective, one test
Write one sentence for the business objective, for example: *"appear when a {{BUYER}} needs
{{OFFER}} and is ready to contact a supplier, and turn that visit into {{CONVERSION}}."*

Every task, page, post and fix must pass: **does it help a real buyer find us, understand what we
genuinely offer, and send an actionable request for work we can fulfil?** If not, it does not proceed.
Reject SEO-tool "keyword ideas" that fail it (competitor names, unrelated places, job-seeker terms).

### 2. Evidence before publication
Never claim a certification, client, project, headcount, partnership, registration, award, rating,
or government relationship that a company document does not evidence. Each claim needs:
a **dated source record**, an **owner**, and an **exact scope** (where, when, under what condition).
Verbal confirmation is not enough.

### 3. One number per claim, one source
Every approved fact lives in one place in code (`lib/claims.ts`) with its exact wording, in every
language. Pages reuse it through `fact("key", locale)`, never a paraphrase. Paraphrase is how
"48–72 h from PO, subject to documents" becomes "48-hour mobilisation".

### 4. Banned words are enforced by code, not memory
Unevidenced superlatives and risky phrases go on a banned list (`banned-claims.mjs`) that the tests
and the crawl gate check against **rendered HTML, titles, descriptions and JSON-LD**. When a claim is
withdrawn, its exact phrasing goes on the list the same day.

Default list to start from: *leading, largest, best, #1, premier, trusted by, proven track record,
guarantee, fully compliant, certified (about the company, unless evidenced), vetted, screened,
same-day, 24/7, exclusive, partner (of a government body or big brand), approved vendor*.

### 5. Write for the buyer, never the job seeker (or the wrong audience)
Know who converts. Filter everyone else out of reporting (negative keyword list) and say plainly on
the site what you don't do ("we don't accept CVs"). Don't build pages for audiences that can't buy.

### 6. No page for something you can't deliver
No page for a product, trade, service or city the business cannot actually supply. A keyword
variation is not proof of an offering. Pages exist for **documented** offerings only.

### 7. Answer first
Every page answers its main question **in the first 40–60 words**, as a complete sentence that could
be quoted alone. That's what featured snippets and AI answers extract. Definitions and background
come second.

### 8. Depth is measured, not guessed
Each page type has a floor of **unique** words (the page's own text, not shared blocks), a fixed FAQ
count, required sections and a direct answer, enforced by tests. But never pad to hit a tool's word
count: depth means buyer-useful facts, tables and checks.

### 9. Structure beats prose for extraction
Tables, checklists and comparison grids are what AI systems and snippets lift reliably. Every page
that compares options gets a table. Every FAQ that's visible gets `FAQPage` schema; nothing
invisible does.

### 10. One entity, identical everywhere
Company name, legal name, registration number, address, phone, email and hours are defined once
(`config/company.ts`) and must be **byte-identical** on the site, schema, `llms.txt`, Google Business
Profile, LinkedIn, Facebook and every directory. State non-affiliation with namesakes.

### 11. The site is half the job
Once the site is technically clean, rankings for commercial "company in <city>" queries depend on
authority: Google Business Profile category and reviews, directory citations, "top companies" list
pages, LinkedIn, and earned links. Start these in week 1. No paid links, PBNs, directory spam, fake
reviews or duplicate business profiles, ever.

### 12. Measure leads, not traffic
The KPI is **qualified leads and revenue**, not sessions or impressions. A month with fewer visits
and more actionable requests is a better month. Every off-site link carries UTM tags; every lead
records its landing page and source.

---

## Evidence labels (use them in every audit and plan)

| Label | Means |
|---|---|
| **VERIFIED** | Measured or read from source/rendered HTML today |
| **DATA** | From Search Console, GA4 or another account tool, with date range |
| **DOCUMENTED** | From an official doc, URL given |
| **REC** | A recommendation |
| **HYPOTHESIS** / **ASSUMPTION** | Inferred, not checked |
| **CONFIRM** | Needs an owner answer or a document before anyone writes it |

Labelling every statement stops opinions being read as measurements, and makes it obvious which
items are blocked on the owner.
