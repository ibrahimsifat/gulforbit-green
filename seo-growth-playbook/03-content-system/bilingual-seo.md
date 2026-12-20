# Bilingual / multilingual SEO

From running Arabic (default, unprefixed) + English (`/en`) on gulforbit.sa. Applies to any
language pair.

## Architecture (set once, don't disturb)

- One URL per language, same path after the prefix: `/services/x` and `/en/services/x`.
- Default locale unprefixed; others prefixed. `x-default` → a deliberate choice (the market's main language).
- Reciprocal hreflang generated centrally, including regional codes (`ar`, `ar-SA`, `en`, `en-SA`, `x-default`). Crawl-verified.
- `lang` and `dir` on `<html>` per locale; RTL-aware layout (logical CSS properties; check phone numbers and Latin strings in RTL, which can render reversed).
- Both languages in the same content file, so a missing translation fails the type check.
- **Don't retrofit localized slugs on indexed URLs.** For new native-language content, consider a native slug on its merits.
- No automatic locale redirect by browser language (`localeDetection: false`); let users and crawlers choose.

## Research each language separately

Searchers in each language search differently. On Gulf Orbit:

| Query type | Dominant language | What we did |
|---|---|---|
| Technical specification (6G welder, TIG, rigger level) | English, even in Arabic sessions | Arabic pages keep the English term (in parentheses) instead of inventing a translation nobody types |
| "Company / supplier in {{city}}" | Arabic | Arabic-native titles and first paragraphs, not translations |
| Regulation and compliance | Arabic, heavily | Write these **Arabic-first**, then adapt to English |
| International procurement | English | Served by `/en` |

## Rules

1. **Researched, not translated.** Write metadata as native search phrases. Several titles that were translations were rewritten.
2. **Glossary with a "never use" column**, per language. Example: in Arabic, "تأجير" (rental) next to workers implies a separately licensed activity; use "توريد" (supply).
3. **Allowed Latin terms** in the other script are listed (e.g. TUV, 6G, MIG, TIG, AutoCAD, HSE, QA/QC, PO, CV, WPS, WPQ). The crawl fails an Arabic page with > 3 untranslated English text blocks.
4. **Same counts in every language:** sections, FAQs, checks. Tested.
5. **Check meta length per language.** Character-to-pixel ratios differ; the trimmer handles Arabic punctuation (`؟`, `،`).
6. **Fonts:** self-host, subset per script, preload only the current locale's font; test layout shift with both fallback and web font, because a sentence that fits in one may wrap in the other.
7. **Brand names are transliterated, never translated.**
8. **Budget:** ~2 native-language articles a month on top of adapted content.
