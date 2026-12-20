/**
 * Content guard test, template. Copy once per page type (products, locations,
 * service × city, industries…) and point `entries` at that type's registry.
 *
 * It encodes the content standard from docs/seo/MASTER-PLAN.md so a page can't
 * ship thin, half-translated, or with a banned claim. On Gulf Orbit these tests
 * caught more defects than any manual review.
 *
 * Run: node --experimental-strip-types --test test/*.test.mjs
 * (plus a small loader for the "@/..." alias; see gulf-orbit test/register.mjs)
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { BANNED_CLAIMS } from "../scripts/banned-claims.mjs";
// import { entries } from "../content/products/registry.ts";
const entries = []; // {{replace with the registry import}}
const TYPE_DIR = "content/products"; // {{folder with one file per entity}}

const LOCALES = ["en", "ar"];
/** Unique words = the entity's own text, NOT shared blocks (steps, CTAs, labels). */
const MIN_WORDS = { en: 700, ar: 600 };
const FAQ_COUNT = 6;
const MIN_SECTIONS = 3;
const MIN_BUYER_CHECKS = 4;
const TITLE_MAX = 60;
const DESC_RANGE = [120, 155];

const published = entries.filter((e) => e.status === "published");
const words = (s) => (s ?? "").split(/\s+/).filter(Boolean).length;
const sum = (list, f) => (list ?? []).reduce((n, x) => n + f(x), 0);

function uniqueWords(c) {
  return (
    words(c.summary) +
    words(c.answerSnippet) +
    sum(c.sections, (s) => words(s.title) + words(s.body)) +
    sum(c.faqs, (f) => words(f.question) + words(f.answer)) +
    sum(c.buyerChecks, words)
  );
}

function allText(c) {
  return JSON.stringify(c);
}

// A file that exists but isn't registered silently never renders.
test("every content file is registered, with a matching slug", () => {
  const onDisk = [];
  const walk = (dir) => {
    for (const d of readdirSync(dir, { withFileTypes: true })) {
      if (d.isDirectory()) walk(`${dir}/${d.name}`);
      else if (d.name.endsWith(".ts") && !["define.ts", "registry.ts"].includes(d.name))
        onDisk.push(d.name.replace(/\.ts$/, ""));
    }
  };
  if (entries.length) walk(TYPE_DIR);
  assert.deepEqual(entries.map((e) => e.slug).sort(), onDisk.sort());
  assert.equal(new Set(entries.map((e) => e.slug)).size, entries.length, "duplicate slug");
});

test("languages carry the same number of list items", () => {
  for (const e of entries) {
    for (const k of ["sections", "faqs", "buyerChecks"]) {
      assert.equal(e.en[k]?.length, e.ar[k]?.length, `${e.slug}: EN/AR ${k} count differs`);
    }
  }
});

test("optional SEO fields are set in every language or none", () => {
  for (const e of entries) {
    for (const k of ["metaTitle", "metaDescription", "answerSnippet"]) {
      const set = LOCALES.map((l) => e[l][k] !== undefined);
      assert.ok(set.every(Boolean) || set.every((x) => !x), `${e.slug}: ${k} set in some languages only`);
    }
  }
});

test("published pages meet the content standard", () => {
  for (const e of published) {
    for (const loc of LOCALES) {
      const c = e[loc];
      const at = `${e.slug} (${loc})`;
      assert.ok(c.answerSnippet, `${at}: no direct answer`);
      assert.ok((c.sections?.length ?? 0) >= MIN_SECTIONS, `${at}: fewer than ${MIN_SECTIONS} sections`);
      assert.equal(c.faqs?.length, FAQ_COUNT, `${at}: expected ${FAQ_COUNT} FAQs`);
      assert.ok((c.buyerChecks?.length ?? 0) >= MIN_BUYER_CHECKS, `${at}: fewer than ${MIN_BUYER_CHECKS} buyer checks`);
      const n = uniqueWords(c);
      assert.ok(n >= MIN_WORDS[loc], `${at}: ${n} unique words, need ${MIN_WORDS[loc]}`);
    }
  }
});

test("meta titles and descriptions fit the snippet", () => {
  for (const e of published) {
    for (const loc of LOCALES) {
      const { metaTitle, metaDescription } = e[loc];
      if (metaTitle) assert.ok(metaTitle.length <= TITLE_MAX, `${e.slug} (${loc}): title ${metaTitle.length} chars`);
      if (metaDescription) {
        const len = metaDescription.length;
        assert.ok(len >= DESC_RANGE[0] && len <= DESC_RANGE[1], `${e.slug} (${loc}): description ${len} chars`);
      }
    }
  }
});

test("no banned claim in any content file", () => {
  for (const e of entries) {
    for (const loc of LOCALES) {
      const text = allText(e[loc]);
      for (const re of BANNED_CLAIMS) {
        const hit = text.match(re);
        assert.equal(hit, null, `${e.slug} (${loc}): banned claim "${hit?.[0]}"`);
      }
    }
  }
});
