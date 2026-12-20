# GEO / AEO: getting named in AI answers

How we measured and worked on visibility in ChatGPT Search, Perplexity, Gemini / AI Overviews and
Copilot. The honest summary: **on-site work makes you citable and accurate; off-site presence makes
you named.** AI answers for "best/who supplies X in Y" cite directories, "top companies" lists and
competitor pages with the city in the URL.

---

## 1. What Google and Bing actually say (checked 2026-09-30)

- **Google:** no special markup or file is needed for AI Overviews / AI Mode. The page must be indexed and snippet-eligible; structured data must match visible text; keep the Business Profile current. `llms.txt` is optional and not a Google requirement.
- **Bing** (secondary report of its GEO guidance): explicit facts, unambiguous entity names, one topic per URL; `noarchive`/`nocache` affect Copilot. Bing Webmaster Tools has an **AI Performance** report (citations, grounding queries). IndexNow speeds discovery.
- Helpful content / E-E-A-T: who wrote it, how, first-hand experience. Trust matters most.

## 2. On-site checklist

- [ ] Every page answers its question in the first 40–60 words (the `answerSnippet` pattern).
- [ ] Differentiating facts appear in that answer, specifically the ones competitors don't state (Gulf Orbit: "clock starts at PO", "covers all of KSA", "24 h priced response").
- [ ] Tables for comparisons, levels, options, what's included.
- [ ] `dateModified` in schema + visible "Updated" date (freshness).
- [ ] One entity graph with `legalName`, `alternateName`, registration `identifier`, `foundingDate`, verified `sameAs`, `knowsAbout`, `hasOfferCatalog`.
- [ ] **Visible entity disambiguation** on `/about` (and in `llms.txt`): "{{Legal name}}, registration {{no.}}, is not affiliated with {{namesakes}}. {{domain}} is its only website."
- [ ] `llms.txt` ([template](../templates/llms.txt.template)): approved facts with conditions, a "Not claimed" line, the full catalogue, links to key pages.
- [ ] AI crawlers allowed in robots.
- [ ] Question → owning page map (below) with each page answering its question directly.
- [ ] IndexNow after every deploy; GSC "Request indexing" for key pages after a claims purge (AI answers kept quoting removed copy from stale snippets).
- [ ] **Never** manipulate: no hidden text, invented stats, fake authority, or prompt-injection-style copy.

### Question → owning page

| Buyer question | Page that must answer it directly |
|---|---|
| Who supplies {{offer}} in {{market}}? | Home + main service page |
| Where can I find {{item}} in {{market}}? | That item's service/product page |
| Who supplies {{offer}} in {{city}}? | Location page |
| What {{categories}} are available? | Catalogue hub: a complete, scannable list |
| How do I get a quotation? | Request page + how-it-works |
| How fast can you deliver? | The page that owns the delivery fact, answer in first 60 words |
| What should a quotation include? | Pricing-structure resource |
| {{Regulatory question}}? | Compliance article (native language first) |

## 3. The monthly AI benchmark

Template: [`../templates/ai-prompt-set.template.md`](../templates/ai-prompt-set.template.md).

- **12 fixed prompts**, the same every month: 3–4 local-supplier prompts, 2 "best/which company" prompts, 3–4 how-to/compliance prompts, 1 speed prompt, 1 pricing prompt, 1–2 prompts in the second language, 1 prompt about a claim you **don't** make (to confirm you're not wrongly credited).
- Run on the 1st of the month in clean sessions of each engine (ChatGPT Search, Perplexity, Gemini/AI Overviews, Copilot).
- Score each: **0** not mentioned · **1** mentioned or cited · **2** cited with facts that match the approved register.
- Also run 2–3 **branded** prompts ("{{Brand}} review", "{{Brand}} {{city}}") to catch entity collisions and stale claims.

### Visibility score (/100, proxy)

| Dimension | What it measures |
|---|---|
| Presence | Named for non-branded prompts at all |
| Accuracy | Facts match the register; no namesake blending; no removed claims |
| Sentiment | Neutral/positive |
| Position | Listed first/early in "who supplies" answers |
| Completeness | Differentiating facts surfaced |
| Consistency | Same company described across languages and engines |

Gulf Orbit baseline 2026-09-25: **27–28/100**, 0 of 13 non-branded prompts, entity blended with a
namesake. Report format: [`../templates/ai-visibility-report.template.md`](../templates/ai-visibility-report.template.md).

## 4. What moves the score (in order)

1. **Fix accuracy first:** entity disambiguation, purge removed claims everywhere (site, profiles, directories), re-index.
2. **Get onto the pages AI cites:** "top {{offer}} companies in {{market}}" list articles (email editors with checkable facts; no paid placement unless marked sponsored), directories, Bing Places, LinkedIn.
3. **Own the unanswered question.** On Gulf Orbit the engine said *"no source gives a timeframe"* for "how quickly can 50 workers be mobilised to Jubail". The page that owns the fact put it in its first 60 words.
4. **Proof content:** real project list, case studies, a named reviewer (owner-gated).
5. **Patience:** indexing plus citation takes days to weeks. Re-check monthly, not daily.

## 5. Reading the results honestly

- Web searches from another country are a **proxy**, not the local result. Label them.
- A competitor can own your wording. When one AI answer credited a competitor with the same "48–72 h", the differentiator became the parts they didn't state.
- Zero non-branded mentions with a clean site means an **authority gap, not a content gap.** Don't respond by writing more pages.
