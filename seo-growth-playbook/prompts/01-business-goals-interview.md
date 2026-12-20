# 01: Business-goals interview

Use it two ways: paste the prompt into Claude so it runs the interview with you in chat, or go
through the question bank yourself and give Claude the answers.

---

## Prompt

```
Run the business-goals interview for this project. Ask me the questions below in small groups
(3–5 at a time), in plain language. After each answer, record it in docs/seo/business-goals.md
using seo-growth-playbook/templates/business-goals.template.md:
- Approved facts go in the table with the EXACT publishable wording, its scope/condition, the
  source document I name, today's date, and who confirmed it.
- Anything I can't back with a document goes in "Pending evidence", not "Approved".
- Anything I say we don't do or don't claim goes in "Owner decisions" and, where it's a risky
  phrase, in scripts/banned-claims.mjs.
Push back if an answer sounds like a claim without a record (e.g. "we're the best", "all our
workers are certified"): ask what document proves it. Verbal confirmation is not enough.
When done, add the approved sentences to lib/claims.ts (every language) and show me the diff.
```

## Question bank

**Objective and buyer**
1. In one sentence: who buys from you, what do they buy, and what do you want them to do on the site (form, call, WhatsApp, booking)?
2. Which job titles make the buying decision? Which ones find you first?
3. What makes a request worth answering? Which 4–5 pieces of information do you need before you can quote?
4. Who visits but can never buy (job seekers, students, consumers, other regions)? What should the site tell them?

**Offer and scope**
5. List every service/product you **actually** supply today. Which are core, which supporting?
6. Anything people ask for that you **don't** supply?
7. Where are your offices (exact address, map pin, hours, phone)? Where do you deliver/serve? Any place you serve without an office?
8. Any market or city where you've actually delivered? Can you name them? What document shows it?

**Identity**
9. Exact registered name(s) in every language, registration number and date, tax registration.
10. Which website(s) and social profiles are yours? Are there companies with similar names? Are any related to you?
11. Which phone number and email are primary? (One, used everywhere.)

**Proof**
12. Certifications: company-level or individual/item-level? Which body? Document?
13. Named clients or projects: may they be published? Is there any confidentiality clause? What exactly was the relationship (direct client, subcontractor, through a contractor)?
14. Any numbers you want to publish (years, headcount, projects, capacity)? What's the record?
15. Response time and delivery time: from what event, for which cases, under what conditions? What would make you miss it?
16. Guarantees, replacements, warranties: in writing in your contracts?
17. Is there a real person willing to be named as reviewer/expert (name, role, years, photo, LinkedIn)?
18. Real photos or video you're allowed to use (no client logos, consent from people shown)?

**Commercial**
19. Will you publish prices? (Default: no. Explain structure only.)
20. What's included vs quoted separately (transport, accommodation, materials…)?

**Decisions**
21. Default language / main market language?
22. Competitors you respect and why buyers choose them over you.
23. Anything you've said in the past (site, profiles, brochures) that you can no longer stand behind?
24. Who has admin access to Google Business Profile, LinkedIn, Facebook, directories?
