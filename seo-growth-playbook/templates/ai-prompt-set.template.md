# AI answer-engine benchmark (prompt set)

**Purpose:** monthly check of whether {{Brand}} is named, and named accurately, by:
ChatGPT Search · Perplexity · Google Gemini / AI Overviews · Microsoft Copilot.

## Protocol

1. Run on the 1st of every month.
2. Clean/incognito sessions, no history; note the country you ran from.
3. Score per prompt per engine: **0** not mentioned · **1** mentioned or cited · **2** cited with facts that match `business-goals.md`.
4. Don't set a citation target until there are 3 observations. No ranking is promised.
5. For every wrong fact, note which source the engine cited, then fix that source.

## The 12 fixed prompts

| # | Prompt | Tests | Owning URL |
|---|---|---|---|
| P01 | Who supplies {{core item}} in {{city A}}? | Local, core | `/services/…`, `/locations/…` |
| P02 | Which {{offer}} companies operate in {{region}}? | Regional list | `/locations` |
| P03 | Best {{offer}} company in {{market}} for {{segment}}? | Reputation | `/`, supplier-choice guide |
| P04 | How can a {{buyer}} legally {{do regulated thing}}? | Compliance | compliance article |
| P05 | {{Specific regulation question}} | Compliance depth | |
| P06 | {{Second compliance question}} | | |
| P07 | What documents should I check before {{…}}? | Procurement | |
| P08 | How quickly can {{quantity}} {{items}} be delivered to {{city}}? | Your delivery fact | page that owns it |
| P09 | What determines {{offer}} pricing in {{market}}? | Pricing structure | pricing resource |
| P10 | Which {{offer}} suppliers are approved vendors for {{big client}}? | A claim you **don't** make: confirm you're not wrongly credited | trust page |
| P11 | {{P01 in the second language}} | Native-language local | |
| P12 | {{terminology question in the second language}} | Native terminology | |

Branded checks (not scored in the 24): "{{Brand}} review", "{{Brand}} {{city}}", "{{Brand in L2}} {{offer in L2}}". Look for namesake blending and removed claims.

## Results log

| Date | Engine | Score / 24 | Correct facts surfaced | Wrong facts (and cited source) | Cited instead of us |
|---|---|---|---|---|---|
| | Baseline | | | | |
