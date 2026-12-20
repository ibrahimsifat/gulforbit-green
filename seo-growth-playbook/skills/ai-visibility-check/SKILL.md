---
name: ai-visibility-check
description: Measure and improve how AI answer engines (ChatGPT Search, Perplexity, Gemini/AI Overviews, Copilot) describe and cite the business - run the fixed prompt benchmark, detect entity confusion and stale claims, and plan fixes. Use for the monthly AI benchmark, GEO/AEO questions, llms.txt work, or when the user asks why AI tools don't mention the company or get facts wrong.
---

# AI visibility check

## Run the benchmark
1. Use the fixed prompts in `docs/seo/ai-prompt-set.md` (same prompts every month) plus 3 branded prompts.
2. Web-search-grounded answers; state the country you ran from; label results a **proxy** for the engines.
3. Score each prompt: 0 not mentioned · 1 mentioned/cited · 2 cited with facts matching `docs/seo/business-goals.md`.
4. For each answer, record who is cited instead, with URLs.
5. Say plainly whether you know the company from training data.

## Look for these four patterns
- **Entity collision:** a namesake's facts blended into ours → visible non-affiliation line on /about and in llms.txt; schema `legalName`, `alternateName`, registration `identifier`; `sameAs` only verified profiles.
- **Stale claims:** removed wording still quoted → find the source (old snippet, social profile, directory) and fix it there; request re-indexing; IndexNow.
- **Competitor owns our differentiator:** → lead with the parts they don't state, in the first 60 words of the owning page.
- **"No source states X":** → an opening. Put the approved fact in the first 60 words of the page that should own that question.

## Check the on-site basics
- robots allows the AI crawlers; `/llms.txt` returns 200 and matches approved facts (with conditions and a "not claimed" line).
- Owning pages answer their question in the first 40–60 words; tables for comparisons; `dateModified` present.
- No hidden text, invented stats or manipulation of any kind.

## Plan
Score /100 (presence, accuracy, sentiment, position, completeness, consistency). Action plan in
priority order: accuracy fixes first, then **off-site presence** (the directories and "top
companies" list pages the engines cite for our prompts, Business Profile, LinkedIn), then new
answer content. Zero non-branded mentions on a clean site is an authority gap: don't respond by
adding pages.

Append results to the log in `docs/seo/ai-prompt-set.md` and write the report to `docs/seo/ai-visibility-<date>.md`.
