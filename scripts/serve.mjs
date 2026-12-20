// Minimal static server for the exported site (out/), with the same clean-URL
// rules as Cloudflare assets: /about -> about.html, /ar/* -> /* (301), 404.html.
// Usage: node scripts/serve.mjs [port]
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { brotliCompressSync, gzipSync } from "node:zlib";

const ROOT = path.resolve("out");
const PORT = Number(process.argv[2] || process.env.PORT || 3456);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".ico": "image/x-icon", ".png": "image/png", ".pdf": "application/pdf", ".vcf": "text/vcard", ".mp4": "video/mp4" };

function resolve(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]).replace(/\/+$/, "") || "/";
  const candidates = clean === "/" ? ["index.html"] : [clean, `${clean}.html`, `${clean}/index.html`];
  for (const c of candidates) {
    const file = path.join(ROOT, c);
    if (file.startsWith(ROOT) && existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
}

createServer((req, res) => {
  const url = req.url || "/";
  if (url === "/ar" || url.startsWith("/ar/")) {
    res.writeHead(301, { Location: url.slice(3) || "/" });
    return res.end();
  }
  const file = resolve(url);
  if (!file) {
    res.writeHead(404, { "Content-Type": TYPES[".html"] });
    return res.end(readFileSync(path.join(ROOT, "404.html")));
  }
  // Compress text like Cloudflare does, so local Lighthouse numbers are realistic.
  const type = TYPES[path.extname(file)] || "application/octet-stream";
  let body = readFileSync(file);
  const headers = { "Content-Type": type, "Cache-Control": url.startsWith("/_next/static/") || url.startsWith("/fonts/") ? "public, max-age=31536000, immutable" : "no-cache" };
  const enc = String(req.headers["accept-encoding"] || "");
  if (/text|javascript|json|xml|svg/.test(type)) {
    if (enc.includes("br")) { body = brotliCompressSync(body); headers["Content-Encoding"] = "br"; }
    else if (enc.includes("gzip")) { body = gzipSync(body); headers["Content-Encoding"] = "gzip"; }
  }
  res.writeHead(200, headers);
  res.end(body);
}).listen(PORT, () => console.log(`serving out/ on http://localhost:${PORT}`));
