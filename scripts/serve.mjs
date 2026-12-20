// Minimal static server for the exported site (out/), with the same clean-URL
// rules as Cloudflare assets: /about -> about.html, /ar/* -> /* (301), 404.html.
// Usage: node scripts/serve.mjs [port]
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve("out");
const PORT = Number(process.argv[2] || process.env.PORT || 3456);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".ico": "image/x-icon" };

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
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  res.end(readFileSync(file));
}).listen(PORT, () => console.log(`serving out/ on http://localhost:${PORT}`));
