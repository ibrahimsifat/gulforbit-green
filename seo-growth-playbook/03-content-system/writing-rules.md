# Writing rules

For every page, post, profile and answer. These rules are why the Gulf Orbit copy survived
procurement checks and AI summarisation.

---

## Before writing anything

1. **Which service page does this send the reader to, and why would they go?** No honest answer → don't write it.
2. **Is every fact in `business-goals.md` / `lib/claims.ts`?** Anything else → it's a question for the owner, not a sentence.
3. **Is the audience a buyer?** If the query is mostly job seekers, students or DIY, don't chase it.
4. **Does a page already own this query?** Check the keyword map. One query, one page. Improve the owner rather than cannibalise it.

## Structure

- **Answer first.** The first 40–60 words answer the title question as a complete, quotable sentence. Background comes after.
- **One topic per URL.** Unambiguous entity names (full brand name, full place names).
- **Tables over prose** for anything comparative: levels, options, what's included, who pays for what.
- **FAQs are real buyer questions**, visible on the page, and only then in `FAQPage` schema.
- **H1 = the query, in natural words.** Title and H1 agree. Sentence case for H2s; no marketing headings ("Turnkey Workforce Mobilization Capabilities" → "How a crew is mobilised").
- **Every commercial page ends in a request**, with the context pre-filled.

## Claims

- Use `fact("key", locale)` for any approved fact. Don't retype it.
- Keep conditions attached: "{{X}} from {{event}}, subject to {{conditions}}".
- **Snippets (titles, meta descriptions) carry only unconditional facts.**
- History says exactly what happened: "has supplied crews **to projects in** Riyadh", not "serves Riyadh", "regularly", "many", "most".
- Relationship words are exact: "to contractors working on", not "for {{big brand}}".
- Never publish prices or rates. Articles about cost explain **structure**, then end at the request.
- No named clients, headcounts, project counts or logos without a written permission and a record.
- Illustrative examples are labelled illustrative.

## Words that need evidence before use

leading, largest, best, premier, preferred, proven track record, trusted by, guarantee, partner
(of a government body or big brand), exclusive, vetted, screened, verified (unless you say who
verified what), certified (about the company), same-day, 24/7, "other suppliers", "most requested".
Put the ones your business can't evidence in `banned-claims.mjs`.

## Style

- Plain, specific, short sentences. Concrete tasks, not adjectives.
- Write for a procurement manager on a phone at a site.
- Say what you *don't* do when it prevents a wrong lead ("we don't accept CVs"; "no office in {{city}}; crews are mobilised from {{office}}").
- Consistent terms: keep a glossary (EN/AR, "never use" column) and treat mismatches between languages as defects.

## Articles specifically

| Must have | Why |
|---|---|
| Direct answer in the first 60 words | Featured snippets and AI extraction |
| One table or structured list of information the buyer can't easily get elsewhere | Extraction + links |
| 3–5 FAQs | Long-tail + extraction |
| Links: ≥ 1 service, ≥ 1 product/trade, the request page | Moves research traffic toward conversion |
| Inline request block at the foot, category pre-selected | Captures without pressure |
| "Last reviewed" date + "general information, not legal/tax advice" on regulatory topics | Trust; wrong regulatory info costs more than the traffic is worth |
| Passes the banned-claims check | Obviously |

**Permanently banned article topics:** filler that attracts no buyer ("What is {{category}}?",
"Benefits of hiring…", "Top 10 trends"). They dilute topical authority.

**Improving beats publishing.** An article at positions 5–15 with impressions and few clicks is
worth more attention than a new one.
