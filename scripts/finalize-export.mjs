// Turns `next build` output (out/) into the static site:
// 1. Arabic is the default locale at the site root: out/ar/** and out/ar.* move up one level.
// 2. Writes Cloudflare _redirects (/ar/* -> /*) and _headers (security + caching).
import { existsSync } from "node:fs";
import { mkdir, readdir, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve("out");
const DEFAULT_LOCALE = "ar";

async function moveInto(src, dest) {
  if ((await stat(src)).isDirectory()) {
    await mkdir(dest, { recursive: true });
    for (const name of await readdir(src)) await moveInto(path.join(src, name), path.join(dest, name));
    await rm(src, { recursive: true });
    return;
  }
  if (existsSync(dest)) throw new Error(`refusing to overwrite ${path.relative(OUT, dest)}`);
  await rename(src, dest);
}

for (const name of await readdir(OUT)) {
  const match = name.match(new RegExp(`^${DEFAULT_LOCALE}(\\..+)$`));
  if (match) await moveInto(path.join(OUT, name), path.join(OUT, `index${match[1]}`));
}
if (existsSync(path.join(OUT, DEFAULT_LOCALE))) await moveInto(path.join(OUT, DEFAULT_LOCALE), OUT);

await writeFile(path.join(OUT, "_redirects"), ["/ar / 301", "/ar/* /:splat 301", ""].join("\n"));
await writeFile(
  path.join(OUT, "_headers"),
  [
    "/*",
    "  X-Content-Type-Options: nosniff",
    "  Referrer-Policy: strict-origin-when-cross-origin",
    "  X-Frame-Options: SAMEORIGIN",
    "  Permissions-Policy: camera=(), microphone=(), geolocation=()",
    "/_next/static/*",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/images/*",
    "  Cache-Control: public, max-age=2592000",
    "/fonts/*",
    "  Cache-Control: public, max-age=31536000, immutable",
    "",
  ].join("\n"),
);
console.log("finalize-export: Arabic hoisted to /, _redirects and _headers written");
