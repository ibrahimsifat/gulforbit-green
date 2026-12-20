---
name: seo-guardrails
description: Check any public-facing copy (page content, titles, meta descriptions, schema, llms.txt, social posts, directory listings, emails) against the project's evidence rules before writing or approving it. Use whenever writing or editing text that visitors, search engines or AI engines will read, or when the user asks "can we say X?".
---

# SEO guardrails: evidence before publication

The project's source of truth is `docs/seo/business-goals.md`. Approved sentences live in
`lib/claims.ts`; banned phrases in `scripts/banned-claims.mjs`. If anything disagrees with
business-goals.md, business-goals.md wins.

## Before writing any public copy

1. Read `docs/seo/business-goals.md` (approved facts, pending evidence, owner decisions, glossary, words that need evidence).
2. List every factual statement the copy will make: numbers, times, places, certifications, clients, projects, history, relationships, guarantees, superlatives.
3. For each statement:
   - **In "Approved facts"** → use the exact wording, via `fact("key", locale)` in code. Keep its scope and condition.
   - **In "Pending evidence"** → don't publish. Say so.
   - **Not in the file** → don't publish. Add it to the owner-questions list as CONFIRM.
4. Scan the draft against `scripts/banned-claims.mjs` and the "words that need evidence" list.

## Hard rules

- A conditional fact ("X from Y, subject to Z") keeps its condition in every language, and **never goes in a title or meta description**. Use an unconditional approved fact there.
- History and relationship wording must be exact: "has supplied … to contractors working on …", never "for {{big client}}", "partner", "approved".
- No named clients, headcounts, counts ("many", "most", "regularly"), logos, ratings or reviews without a record and permission.
- Item-level certification (a worker's or product's card) is never written as a company approval.
- Never publish prices or rates. Explain structure.
- Never target competitor or namesake brand names.
- Only claim offices where `config/company.ts` has them; say "no office in {{city}}" rather than implying one.
- Illustrative examples are labelled illustrative.
- Write for the buyer; one plain line tells wrong-audience visitors what we don't do.
- Second language: use the glossary; respect the "never use" column.

## When a claim is withdrawn

Same day: remove it from `lib/claims.ts`, business-goals.md (move to a dated "withdrawn" note), every page, `llms.txt`, schema; add its phrasing (every language) to `scripts/banned-claims.mjs`; list the off-site profiles and directories that may still carry it; list URLs to re-index.

## Output

When reviewing copy, return a table: statement | status (APPROVED / MIS-SCOPED / PENDING / UNEVIDENCED / BANNED) | fix. Then the corrected copy.
