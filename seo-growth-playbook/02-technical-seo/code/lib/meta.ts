/**
 * Meta description helpers.
 *
 * Industry, location and trade pages were using `answerSnippet` as the meta
 * description. That field exists to be a complete direct answer for AI
 * extraction and featured snippets, so it is deliberately long — which meant
 * 67 of 140 pages shipped a description Google truncates mid-sentence.
 *
 * The snippet stays exactly as written on the page. This only produces a
 * shorter companion for the `<meta>` tag, preferring a hand-written one where
 * the page is commercially important enough to deserve it.
 */

/** Google truncates around 155-160 characters; leave a little headroom. */
const MAX = 155;

/** Sentence terminators, Latin and Arabic. */
const SENTENCE_END = /[.!?؟](?=\s|$)/g;
/** Clause boundaries to fall back on, Latin and Arabic. */
const CLAUSE_END = /[—–;:،,](?=\s)/g;

function lastMatchBefore(text: string, pattern: RegExp, limit: number) {
  let index = -1;
  for (const match of text.matchAll(pattern)) {
    if (match.index === undefined) continue;
    if (match.index > limit) break;
    index = match.index;
  }
  return index;
}

/**
 * Trim to a natural boundary under `max`, preferring a full sentence, then a
 * clause, then a word. Never cuts a word in half and never leaves dangling
 * punctuation.
 */
export function toMetaDescription(text: string, max: number = MAX): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;

  // The terminator is kept, so it must sit at index max - 1 at the latest.
  const sentence = lastMatchBefore(clean, SENTENCE_END, max - 1);
  if (sentence > max * 0.55) return clean.slice(0, sentence + 1).trim();

  const clause = lastMatchBefore(clean, CLAUSE_END, max);
  if (clause > max * 0.55) return clean.slice(0, clause).replace(/[\s—–;:،,]+$/, "").trim();

  const space = clean.lastIndexOf(" ", max - 1);
  const cut = space > 0 ? space : max - 1;
  return clean.slice(0, cut).replace(/[\s—–;:،,.]+$/, "").trim() + "…";
}

/**
 * The hand-written description when there is one, otherwise a trimmed snippet.
 */
export function metaDescription(explicit: string | undefined, fallback: string): string {
  if (explicit && explicit.trim()) return explicit.trim();
  return toMetaDescription(fallback);
}

/**
 * Titles rendered through the layout's `%s | <siteName>` template have roughly
 * 47 characters to play with before Google starts truncating the result. Where
 * a generated title is built from a variable-length name - a city, a trade -
 * one value fits and the next does not.
 *
 * `fitTitle` takes the fuller phrasing and the shorter one and returns
 * whichever still fits, so a short city keeps ", Saudi Arabia" and
 * "King Salman Energy Park (SPARK)" drops it instead of being cut mid-phrase.
 */
const TITLE_BODY_MAX = 47;

export function fitTitle(preferred: string, fallback: string): string {
  return preferred.length <= TITLE_BODY_MAX ? preferred : fallback;
}
