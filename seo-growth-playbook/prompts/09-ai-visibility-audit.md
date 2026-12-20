# 09: AI visibility audit

```
Audit how AI answer engines describe {{Brand}}. Write docs/seo/ai-visibility-<today>.md from
seo-growth-playbook/templates/ai-visibility-report.template.md. Audit mode: no code changes.

1. Run the 12 prompts in docs/seo/ai-prompt-set.md plus 3 branded prompts ("{{Brand}} review",
   "{{Brand}} {{city}} {{offer}}", the brand in the second language) as web-search-grounded
   answers. State where you ran them from; label the results a proxy.
2. For each: mentioned? position? accurate against business-goals.md? who is cited instead, and
   which URLs?
3. Check your own knowledge: do you know this company from training data? Say so plainly.
4. Look specifically for: namesake blending, removed claims still quoted (and the stale source),
   a competitor credited with our differentiator, and any prompt where the answer says "no source
   states X" (an opening we can fill).
5. Verify crawl access (robots, llms.txt returns 200 and matches approved facts) and entity
   schema (legalName, alternateName, identifier, sameAs only verified profiles).
6. Score /100 across presence, accuracy, sentiment, position, completeness, consistency.
7. Action plan in priority order with expected impact and CONFIRM items. Separate on-site fixes
   from off-site work (list pages and directories that engines cite for our prompts).
8. Append the scores to the results log in ai-prompt-set.md.
```
