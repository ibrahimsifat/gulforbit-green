# 11: Handoff / continue in a new session

Keep a filled-in copy of this in `docs/seo/prompts/continue.md` and update its **Status** section
at the end of every working session. A new session then starts with full context in one paste.

---

```
# Handoff: continue the SEO plan (updated {{date}})

## Read these first
| Doc | What it holds |
|---|---|
| docs/seo/business-goals.md | Facts of record, approved claims, banned words, glossary, owner decisions. Wins over every other doc. |
| docs/seo/MASTER-PLAN.md | Plan and work queue: counts (§1), decisions (§2), next (§3), content standards (§4), guardrails (§5). |
| docs/seo/content-plan.md | Article clusters; done ones marked. |
| docs/plan/README.md | Off-site plan. |

## Code patterns to copy
- One file per entity: content/<type>/<group?>/<slug>.ts with define.ts + registry.ts.
- lib/claims.ts: FACTS; use fact(), never retype.
- Guard tests per content type in test/.
- scripts/content-dates.mjs: add a section for any new content folder; run pnpm seo:dates before committing.

## Release checklist (every batch)
1. pnpm test, tsc --noEmit, lint, knip
2. pnpm seo:dates
3. pnpm build; PORT=3456 pnpm start; node scripts/seo-crawl.mjs http://localhost:3456
   (always pass localhost)
4. Never submit the real form locally (live email keys).
5. Commit only when the owner says so. {{Pushing main deploys to production.}}

## Status
Done: {{…}}
Queue (follow MASTER-PLAN §3): 1. {{…}} 2. {{…}}
Waiting on the owner: see "Pending evidence" in business-goals.md.

## Claim rules (short version; business-goals.md is the full list)
- Offices: only {{…}}.
- {{Delivery fact}}: always in full, never faster, never in snippets.
- History: only {{…}}; no "most", "many", "regularly".
- No client names, no rates.
- Words to avoid: {{…}}.
- {{L2}}: never {{term}} next to {{noun}}.
```
