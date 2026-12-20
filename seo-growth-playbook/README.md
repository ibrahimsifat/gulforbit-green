# SEO Growth Playbook

Everything learned building **gulforbit.sa**, packaged so the same strategy, rules, prompts, skills
and code can be used on another project.

This folder is self-contained. Copy it into a new repository and follow **Quick start**.

---

## What this playbook produces

A website that:

1. **Gets found** by the buyers who are ready to contact a supplier, in Google, Bing and AI answer engines (ChatGPT, Perplexity, Gemini, Copilot).
2. **Says only what the business can prove,** so procurement checks, journalists and AI answers never catch it out.
3. **Turns visits into actionable leads** (RFQs, calls, WhatsApp), not just traffic.
4. **Cannot regress.** Tests and a crawl gate fail the build when a page gets thin, loses its canonical or hreflang, or publishes a banned claim.

## The one idea behind all of it

> **Every task must pass one test:** does it help a real buyer find us, understand what we genuinely
> offer, and send an actionable request for work we can fulfil? If not, it does not proceed.

Everything else here (word floors, claim registers, crawl gates, off-site plans) is a way of
enforcing that test at scale.

---

## Quick start (new project)

| Step | Do this | File |
|---|---|---|
| 1 | Read the story of what worked and what didn't (15 min) | [`00-case-study.md`](./00-case-study.md) |
| 2 | Copy `CLAUDE.md.template` to the new repo root as `CLAUDE.md`, and the `skills/` folders to `.claude/skills/` | [`CLAUDE.md.template`](./CLAUDE.md.template), [`skills/`](./skills/) |
| 3 | Paste the kickoff prompt into Claude Code in the new repo | [`prompts/00-kickoff-new-project.md`](./prompts/00-kickoff-new-project.md) |
| 4 | Fill in the business-goals interview with the owner. **Nothing gets published before this exists** | [`prompts/01-business-goals-interview.md`](./prompts/01-business-goals-interview.md), [`templates/business-goals.template.md`](./templates/business-goals.template.md) |
| 5 | Install the technical SEO code (Next.js) or port it to your stack | [`02-technical-seo/`](./02-technical-seo/README.md) |
| 6 | Follow the phased roadmap in order | [`01-strategy/02-phased-roadmap.md`](./01-strategy/02-phased-roadmap.md) |
| 7 | Run the monthly routine forever | [`07-routines/monthly-routine.md`](./07-routines/monthly-routine.md) |

## Folder map

```
seo-growth-playbook/
├── README.md                     ← you are here
├── 00-case-study.md              ← what we did on Gulf Orbit, day by day, with results and mistakes
├── CLAUDE.md.template            ← project memory file for the new repo
│
├── 01-strategy/
│   ├── 01-principles.md          ← the 12 rules the whole system rests on
│   ├── 02-phased-roadmap.md      ← Phase 0 → Phase 10, in the order that worked
│   └── 03-lessons-learned.md     ← mistakes, near-misses and "corrected findings"
│
├── 02-technical-seo/             ← standards + reusable Next.js code (crawl gate, claims, sitemap dates, IndexNow…)
├── 03-content-system/            ← page types, word floors, answer-first writing, internal linking, bilingual SEO
├── 04-geo-ai-visibility/         ← llms.txt, AI crawlers, entity disambiguation, the monthly AI prompt benchmark
├── 05-off-site-authority/        ← Google Business Profile, reviews, NAP, directories, LinkedIn, video, UTM rules
├── 06-conversion-measurement/    ← lead definition, CTA matrix, attribution, lead log, monthly report
├── 07-routines/                  ← release checklist, monthly and quarterly routines
│
├── templates/                    ← fill-in-the-blanks versions of every planning doc
├── prompts/                      ← copy-paste prompts for each stage of the work
└── skills/                       ← Claude Code skills (drop into .claude/skills/)
```

## How the documents relate

```
business-goals.md  ──────── source of truth: facts, approved wording, banned words, owner decisions
      │                     (if anything disagrees with it, it wins)
      ▼
MASTER-PLAN.md  ─────────── plan of record: current state, next steps, content standards, guardrails
      │
      ├── content-plan.md      what to write, in what order, and where each piece sends the reader
      ├── keyword-map.md       real Search Console queries → the one page that owns each
      ├── ai-prompt-set.md     fixed prompts run monthly against AI engines
      └── off-site plan        GBP, LinkedIn, directories, reviews
      │
      ▼
code guards  ────────────── claims.ts (approved sentences) · banned-claims.mjs · content tests · seo-crawl.mjs
```

The docs decide. The code enforces. The routines measure and feed back into the docs.

## What "success" meant, honestly

Gulf Orbit went from a site with fabricated claims, a blended identity and thin pages to **330 pages
passing every technical check, 0 banned claims, and Search Console impressions up ~2.8× per 30 days**
in the first quarter. Commercial "company in <city>" queries were still on pages 2–5 at the end.
The lesson, written into this playbook: **after the site is clean, the bottleneck is off-site
authority (Google Business Profile, reviews, directories, LinkedIn), not more pages.** Plan for both
from day one. See [`00-case-study.md`](./00-case-study.md) for the numbers.
