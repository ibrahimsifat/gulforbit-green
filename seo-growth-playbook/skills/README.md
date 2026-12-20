# Claude Code skills

Copy each folder into the new project's `.claude/skills/`:

```bash
mkdir -p .claude/skills
cp -r seo-growth-playbook/skills/*/ .claude/skills/
```

Claude Code loads them automatically and uses them when the task matches the description, or
when you type `/seo-guardrails`, `/seo-release-check`, and so on.

| Skill | Use it when |
|---|---|
| [`seo-guardrails`](./seo-guardrails/SKILL.md) | Writing or approving any public text: checks every claim against `business-goals.md` |
| [`seo-release-check`](./seo-release-check/SKILL.md) | Before committing/deploying: tests, build, local crawl, adversarial diff review |
| [`seo-content-writer`](./seo-content-writer/SKILL.md) | Writing or upgrading pages and articles to the tested standard |
| [`gsc-quick-wins`](./gsc-quick-wins/SKILL.md) | Monthly: queries at positions 5–15 → title, H1 and first paragraph fixes |
| [`ai-visibility-check`](./ai-visibility-check/SKILL.md) | Monthly AI benchmark, GEO work, entity confusion, llms.txt |

They assume the project keeps its docs at `docs/seo/` (business-goals, MASTER-PLAN, keyword-map,
negative-keywords, ai-prompt-set) and the code at `lib/claims.ts`, `scripts/banned-claims.mjs`,
`scripts/seo-crawl.mjs`. Adjust the paths if yours differ.

## Third-party skills used on Gulf Orbit

Also installed there via `skills-lock.json` (from public GitHub skill repos); worth adding:

| Skill | Source |
|---|---|
| `seo-audit` | `coreyhaines31/marketingskills` → `skills/seo-audit/SKILL.md` |
| `copywriting` | `coreyhaines31/marketingskills` → `skills/copywriting/SKILL.md` |
| `vercel-react-best-practices` | `vercel-labs/agent-skills` → `skills/react-best-practices/SKILL.md` |

Review any third-party skill before installing: it's instructions that Claude will follow.
