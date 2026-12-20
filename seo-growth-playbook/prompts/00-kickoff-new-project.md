# 00: Kickoff prompt (new project)

Paste into Claude Code at the root of the new repository, after copying the playbook folder in.

---

```
You are setting up SEO and lead generation for this project using the playbook in
seo-growth-playbook/. It was built on a previous project (gulforbit.sa) and holds the
strategy, rules, templates, prompts, skills and reusable code.

Read, in this order, before doing anything else:
1. seo-growth-playbook/README.md
2. seo-growth-playbook/00-case-study.md
3. seo-growth-playbook/01-strategy/01-principles.md
4. seo-growth-playbook/01-strategy/02-phased-roadmap.md
5. seo-growth-playbook/01-strategy/03-lessons-learned.md

Then explore this codebase and tell me:
- Stack (framework, rendering, i18n, hosting), and how pages and content are stored.
- Every page type and roughly how many pages of each.
- What SEO plumbing exists already (metadata, canonicals, hreflang, sitemap, robots,
  schema, llms.txt) versus what the playbook's 02-technical-seo/checklist.md expects.
- Every public claim you can find (numbers, certifications, clients, years, guarantees,
  superlatives, speed promises), listed with file:line. Don't judge them yet.
- Forms and conversion paths, and whether attribution is captured.

Then set up the working docs:
- Copy seo-growth-playbook/CLAUDE.md.template to ./CLAUDE.md and fill in what you know.
- Copy the skills in seo-growth-playbook/skills/ to .claude/skills/.
- Create docs/seo/ with business-goals.md and MASTER-PLAN.md from the templates, filled in
  as far as the code allows, with every unknown marked CONFIRM.

Finally, give me the numbered list of questions I (the owner) must answer before anything is
published: prompts/01-business-goals-interview.md has the question bank.

Rules for this whole project:
- Evidence labels on every finding: VERIFIED / DATA / DOCUMENTED / REC / HYPOTHESIS / CONFIRM.
- Never invent a fact, client, number, certification or review. Unknown = CONFIRM.
- Don't commit or push until I say so.
```
