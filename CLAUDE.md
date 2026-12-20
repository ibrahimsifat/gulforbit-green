# Gulf Orbit Green: project memory for Claude

B2B supplier of seedlings, trees and palms, planting, landscaping and irrigation installation for
businesses and contractors in Riyadh and beyond. Site: gulforbitgreen.com. A brand of Gulf Orbit Company
(CR 7023622322, gulforbit.sa, `../gulf-orbit`), whose SEO playbook this project follows (`seo-growth-playbook/`).

**Single objective:** appear when a contractor or business needs plants, trees, palms, planting,
landscaping or irrigation and is ready to contact a supplier, and turn that visit into a WhatsApp quote request.

**The test for every task:** does it help a contractor find us, understand what we genuinely supply,
and send an actionable request for work we can fulfil? If not, it does not proceed.

## Read before any content, SEO or copy work

| File | Role |
|---|---|
| `docs/seo/business-goals.md` | **Source of truth.** Approved facts, owner questions (CONFIRM), glossary, banned words. Wins over everything |
| `docs/seo/MASTER-PLAN.md` | **Plan of record.** Strategy, phases, sub-plans, 90-day calendar, guardrails |
| `docs/research/market-and-competitors.md` | Market, SERPs, competitor teardown, keyword universe |
| `seo-growth-playbook/` | Reusable playbook: principles, page standards, prompts, templates |

## Stack

- Next.js 16 App Router, static export (`output: "export"`), Tailwind 3, no CMS
- Locales: Arabic default **unprefixed** (`app/[locale]` with `ar`, hoisted to `/` by `scripts/finalize-export.mjs`), English at `/en`. x-default = Arabic. Dev server maps `/x` → `/ar/x` with rewrites
- Content: `content/services.ts` + `content/services-extra.ts` (10 services), `content/species.ts` (30 species, one page each at `/trees/<slug>`), `content/home.ts`, `content/site.ts`
- Design system: docs/design/DESIGN-PLAN.md; custom icons in `components/icons/`; motion in `app/globals.css` + `components/Motion.tsx`
- Company profile: designed in Claude Design (Arabic-first, 17 pages); the published PDF is `public/profile/gulf-orbit-green-company-profile-2026.pdf`, linked by `components/ProfileDownload.tsx` (home, about, contact, footer). Replace that file to update it
- Latest SEO/AI-search review and spam-policy self-check: docs/research/seo-geo-review-2026-12-20.md
- NAP: `config/company.ts` only. SEO helpers: `lib/seo/*` (metadata, hreflang, entity graph with stable `@id`)
- Photos: `public/images/nursery/<name>-{480,960}.webp`, rendered by `components/Img.tsx`
- Hosting: Cloudflare Workers static assets (`wrangler.toml`), `out/_redirects` and `out/_headers` from the export script

## Commands

```bash
pnpm test                                   # content guards: banned claims, lengths, FAQs, parity, word floors
pnpm lint && npx tsc --noEmit
pnpm build                                  # next build + finalize-export
pnpm start                                  # serves out/ on :3456 (scripts/serve.mjs)
node scripts/seo-crawl.mjs http://localhost:3456   # crawl gate; ALWAYS local
pnpm dev                                    # :3002
node --experimental-strip-types scripts/make-llms.mjs   # regenerate public/llms.txt after content changes
node scripts/make-contact-assets.mjs        # regenerate WhatsApp QR + vCard after NAP changes
node scripts/make-brand-assets.mjs          # rebuild logo, favicons, OG image from brand/source/
node --experimental-strip-types scripts/build-profile.mjs   # early profile draft: profile/src → HTML + PDF (not committed)
```

## Rules

1. No claim without evidence: certifications, clients, years, nursery size, tree counts, government work. Unknown → CONFIRM in business-goals.md.
2. No prices. No "guarantee"/"ضمان" without a written term. The nursery is ours and in Riyadh, but never state its size, area or tree count without evidence.
3. No page for a species, service or city we can't supply. Species pages only after the owner's stock list (Q5).
4. Write for contractors and businesses, not single-plant home shoppers.
5. Arabic is researched, not translated. Use the glossary (توريد, not بيع, on B2B pages).
6. Every commercial page's primary CTA is WhatsApp with page context + `/request-quote`.
7. Photos are real; captions say only what the photo shows.
8. Commit only when the owner says so.
9. Label findings VERIFIED / DATA / DOCUMENTED / REC / HYPOTHESIS / CONFIRM.
