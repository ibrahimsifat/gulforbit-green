// Builds the company profile (profile/src/index.html) into one self-contained HTML file
// and an A4-landscape PDF. Species come from content/species.ts so the profile matches the site.
// Run: node --experimental-strip-types scripts/build-profile.mjs [--no-pdf]
import { readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { dirname, resolve, extname } from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";
import { SPECIES } from "../content/species.ts";

const SRC = "profile/src/index.html";
const NAME = "Gulf-Orbit-Green-Company-Profile-2026";
const OUT_HTML = `profile/${NAME}.html`;
const OUT_PDF = `profile/${NAME}.pdf`;
const MIME = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

let src = readFileSync(SRC, "utf8");
const species = SPECIES.map((s) => ({ ar: s.ar, en: s.en, bot: s.botanical ?? "", cat: s.category }));
src = src.replace("/*SPECIES*/[]", JSON.stringify(species));

const base = dirname(resolve(SRC));
const assets = [...new Set([...src.matchAll(/(?:(?:src|href)="|url\(")(\.\.\/[^"]+)"/g)].map((m) => m[1]))];

/** Inline every asset. For the PDF, photos go in as JPEG: Chrome stores WebP uncompressed in PDFs. */
async function build(forPdf) {
  const map = new Map();
  for (const rel of assets) {
    const file = resolve(base, rel);
    if (!existsSync(file)) throw new Error(`Missing asset: ${rel}`);
    const ext = extname(file);
    const photo = forPdf && ext === ".webp" && rel.includes("/images/");
    const buf = photo ? await sharp(file).jpeg({ quality: 80, mozjpeg: true }).toBuffer() : readFileSync(file);
    map.set(rel, `data:${photo ? "image/jpeg" : MIME[ext]};base64,${buf.toString("base64")}`);
  }
  let out = src.replace(/(src|href)="(\.\.\/[^"]+)"/g, (_, attr, rel) => `${attr}="${map.get(rel)}"`);
  out = out.replace(/url\("(\.\.\/[^"]+)"\)/g, (_, rel) => `url("${map.get(rel)}")`);
  if (/["(]\.\.\//.test(out)) throw new Error("A relative asset path was left un-inlined");
  return out;
}

const html = await build(false);
writeFileSync(OUT_HTML, html);
console.log(`${OUT_HTML}: ${(html.length / 1024 / 1024).toFixed(1)} MB, ${assets.length} assets inlined`);

if (!process.argv.includes("--no-pdf")) {
  const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  const TMP = `profile/.pdf-source.html`;
  if (!existsSync(chrome)) { console.log("Chrome not found: open the HTML and press PDF to save one."); process.exit(0); }
  writeFileSync(TMP, await build(true));
  execFileSync(chrome, [
    "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=8000",
    `--print-to-pdf=${resolve(OUT_PDF)}`, `file://${resolve(TMP)}`,
  ], { stdio: "ignore" });
  rmSync(TMP);
  console.log(`${OUT_PDF} written`);
}
