# Prompts

Copy-paste prompts for Claude Code (or any capable agent with repo access), one per stage of the
work. They assume the playbook folder is in the repo at `seo-growth-playbook/` (or `docs/playbook/`;
adjust the paths).

| # | Prompt | When |
|---|---|---|
| 00 | [Kickoff: new project](./00-kickoff-new-project.md) | Day 1 in a new repo |
| 01 | [Business-goals interview](./01-business-goals-interview.md) | Day 1, with the owner |
| 02 | [Claims purge](./02-claims-purge.md) | Right after 01 |
| 03 | [Technical foundation](./03-technical-foundation.md) | Week 1–2 |
| 04 | [Full SEO audit](./04-full-seo-audit.md) | After the foundation, then quarterly |
| 05 | [Page scorecard](./05-page-scorecard.md) | After the audit, then quarterly |
| 06 | [Build a page type](./06-build-page-type.md) | For each type (products, locations, industries…) |
| 07 | [Write an article](./07-write-article.md) | Each article |
| 08 | [Monthly review](./08-monthly-review.md) | First working day of the month |
| 09 | [AI visibility audit](./09-ai-visibility-audit.md) | Baseline, then monthly |
| 10 | [Off-site profiles audit + plan](./10-off-site-audit.md) | Week 1, then quarterly |
| 11 | [Handoff / continue](./11-handoff-continue.md) | Start of any new session |

**Tips from the Gulf Orbit sessions**

- Start every session by pointing Claude at `business-goals.md` and `MASTER-PLAN.md`. Most mistakes came from sessions that skipped them.
- Ask for **evidence labels** (VERIFIED / DATA / REC / CONFIRM) on every finding.
- Ask Claude to **verify each audit finding in the rendered HTML** before fixing it.
- Keep owner questions numbered and in one list; answer them in chat and have Claude record the answers in `business-goals.md` with the date.
- Tell Claude when not to commit or push; if the main branch deploys to production, say "commit only when I say so".
