# 05: Page scorecard

```
Score every indexable page of this site and write docs/seo/page-scorecard-<today>.md using
seo-growth-playbook/templates/page-scorecard.template.md.

Method: build locally, start it, crawl all sitemap URLs from localhost (no production crawl), and
pull Search Console for the last 90 days.

Measure per page: title length and uniqueness, description length, H1 count and wording, heading
style, unique words inside <main> (text appearing on fewer than 4 pages of the same language),
whether the first 60 words answer the page's question, dateModified and visible date, own image
and alt text, inbound and outbound internal links, where the primary CTA points, schema types
and whether they match the visible content.

Score each page type with the rubric (titles 10, headings 10, depth 20, intent/answer 10,
E-E-A-T 15, image 5, links 10, CTA 10, schema 10). Group pages by type; don't list 300 identical
rows. Give min/median unique words per type.

Then list the gaps in priority order (P1 conversion, P2 trust, P3 images, P4 thin types,
P5 polish, P6 wait-and-measure), each with pages affected, label, fix, effort and impact. Include
a "Not recommended" section (e.g. padding to a tool's word count). Propose batches of work that
fit one session each. Put owner questions in their own section.

Before implementing any batch, re-verify its findings against the code and rendered HTML, and
record corrected findings in the implementation-status table.
```
