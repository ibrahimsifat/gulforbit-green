/**
 * Writes lib/content-dates.json: the date each sitemap section's content last
 * changed, taken from the git history of the files that render it. The sitemap
 * reads it for <lastmod>, so search engines see real change dates instead of
 * the build time (which Google ignores because it changes on every deploy).
 * The same dates feed `dateModified` in WebPage/Article JSON-LD and a visible
 * "Updated <date>" line under the H1.
 *
 *   pnpm seo:dates        # run before committing content changes
 *
 * A section whose files have uncommitted changes gets today's date.
 * Shared chrome (navbar, footer, translation files) is left out on purpose:
 * counting it would mark every page as changed whenever a label changes.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, writeFileSync } from "node:fs";

/** Fixed pages: key → files/folders that render the page's own content. */
const SECTIONS = {
  "page:": ["app/[locale]/page.tsx", "components/home"],
  "page:about": ["app/[locale]/about", "components/about"],
  "page:services": ["app/[locale]/services/page.tsx"],
  "page:request-quote": ["app/[locale]/request-quote"],
  "page:contact": ["app/[locale]/contact", "components/contact"],
  services: ["lib/services-data.ts", "app/[locale]/services/[id]"],
};

/**
 * One section per content file, so editing one entity only moves that page's
 * lastmod. Use the pattern `content/<type>/<slug>.ts` (or `<group>/<slug>.ts`).
 */
function perFile(prefix, dir, template, skip = ["define.ts", "registry.ts", "README.md"]) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) perFile(prefix, `${dir}/${entry.name}`, template, skip);
    else if (!skip.includes(entry.name) && entry.name.endsWith(".ts"))
      SECTIONS[`${prefix}:${entry.name.replace(/\.ts$/, "")}`] = [`${dir}/${entry.name}`, template];
  }
}

// perFile("product", "content/products", "app/[locale]/products/[group]/[slug]");
// perFile("location", "content/locations", "app/[locale]/locations/[slug]");
// perFile("industry", "content/industries", "app/[locale]/industries/[slug]");

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const today = new Date().toISOString().slice(0, 10);

const dates = {};
for (const [key, paths] of Object.entries(SECTIONS)) {
  const existing = paths.filter((p) => existsSync(p));
  if (!existing.length) throw new Error(`No files for section "${key}": ${paths.join(", ")}`);
  const dirty = git("status", "--porcelain", "--", ...existing);
  const committed = git("log", "-1", "--format=%cs", "--", ...existing);
  dates[key] = dirty || !committed ? today : committed;
}

writeFileSync("lib/content-dates.json", `${JSON.stringify(dates, null, 2)}\n`);
console.log(`Wrote lib/content-dates.json (${Object.keys(dates).length} sections)`);
