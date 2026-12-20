// Content guards (playbook principle 8: depth is measured, not guessed).
// Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { SERVICES } from "../content/services.ts";
import { HOME, HOME_FAQS, UI, TREE_CATEGORIES, GALLERY, PROCESS } from "../content/site.ts";
import { BANNED_CLAIMS } from "../scripts/banned-claims.mjs";
import { HOME_V1 } from "../content/home.ts";

const words = (s) => s.split(/\s+/).filter(Boolean).length;
const text = (svc, l) =>
  [svc.h1[l], svc.answer[l], ...svc.includes[l], ...svc.forWhom[l], ...svc.sendUs[l], ...svc.sections.flatMap((x) => [x.h[l], x.body[l]]), ...svc.faqs.flatMap((f) => [f.q[l], f.a[l]])].join(" ");

// v0 floors; MASTER-PLAN target is AR ≥ 600 / EN ≥ 700 once owner facts (species, sizes, nursery) exist.
const FLOOR = { ar: 300, en: 400 };

test("no banned or unevidenced claims anywhere in content", () => {
  const all = JSON.stringify({ SERVICES, HOME, HOME_FAQS, UI, TREE_CATEGORIES, GALLERY, PROCESS, HOME_V1 });
  for (const re of BANNED_CLAIMS) assert.ok(!re.test(all), `banned phrase matched: ${re}`);
});

for (const s of SERVICES) {
  test(`service ${s.slug} meets the page standard`, () => {
    for (const l of ["ar", "en"]) {
      assert.ok(s.metaTitle[l].length <= 60, `${s.slug} ${l} title ${s.metaTitle[l].length} > 60`);
      const d = s.metaDescription[l].length;
      assert.ok(d >= 110 && d <= 165, `${s.slug} ${l} description length ${d}`);
      const a = words(s.answer[l]);
      assert.ok(a >= 30 && a <= 70, `${s.slug} ${l} answer is ${a} words`);
      const w = words(text(s, l));
      assert.ok(w >= FLOOR[l], `${s.slug} ${l} has ${w} words, floor ${FLOOR[l]}`);
    }
    assert.equal(s.faqs.length, 6, `${s.slug} needs 6 FAQs`);
    assert.ok(s.sections.length >= 2);
    for (const k of ["includes", "forWhom", "sendUs"]) assert.equal(s[k].ar.length, s[k].en.length, `${s.slug} ${k} AR/EN parity`);
    for (const r of s.related) assert.ok(SERVICES.some((x) => x.slug === r), `${s.slug} links to unknown ${r}`);
  });
}

test("home copy fits snippets", () => {
  for (const l of ["ar", "en"]) {
    assert.ok(HOME.metaTitle[l].length <= 60, `home ${l} title`);
    assert.ok(HOME.metaDescription[l].length <= 165, `home ${l} description`);
  }
  assert.equal(HOME_FAQS.length, 6);
});
