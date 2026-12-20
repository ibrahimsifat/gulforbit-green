// Builds web logo, favicon and share-image files from the owner's logo files in brand/source/.
// The source logos sit on a light-grey (#F8F8F8) background: this keys it out to transparency,
// keeping anti-aliased edges. Run: node scripts/make-brand-assets.mjs
import sharp from "sharp";
import { mkdirSync, writeFileSync } from "node:fs";

const SRC = "brand/source";
const OUT = "public/brand";
mkdirSync(OUT, { recursive: true });

export const NAVY = [8, 53, 90]; // #08355A, the logo's blue
export const GREEN = [19, 153, 74]; // #13994A, the logo's green
const BG = 248;

/** Key the light background out to alpha, then trim to the drawing. */
async function transparent(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const p = [data[i], data[i + 1], data[i + 2]];
    // Nearest brand colour by how the pixel leans: green channel above blue → green ink.
    const ink = p[1] - p[2] > 10 ? GREEN : NAVY;
    const a = Math.max(0, Math.min(1, (BG - p[0]) / (BG - ink[0])));
    const solid = a > 0.97;
    const c = solid ? p : ink;
    out[j] = c[0]; out[j + 1] = c[1]; out[j + 2] = c[2];
    out[j + 3] = Math.round((a < 0.04 ? 0 : a) * 255);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer()
    .then((b) => sharp(b).trim({ threshold: 1 }).png().toBuffer());
}

const mark = await transparent(`${SRC}/logo-mark.webp`);
const lockup = await transparent(`${SRC}/logo-lockup.webp`);

/** Light variant for dark backgrounds: the navy ink becomes white, the green stays. */
async function onDark(buf) {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] && data[i + 2] - data[i + 1] > 0) { data[i] = 255; data[i + 1] = 255; data[i + 2] = 255; }
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}

// Square, padded mark for icons.
async function square(size, pad, bg) {
  const inner = Math.round(size * (1 - pad * 2));
  const m = await sharp(mark).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: m, gravity: "centre" }]).png({ compressionLevel: 9 }).toBuffer();
}
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
const white = { r: 255, g: 255, b: 255, alpha: 1 };

// Header/footer mark (displayed at up to ~48 CSS px; 3x for sharp screens).
await sharp(mark).resize(144, 144, { fit: "contain", background: clear }).webp({ quality: 92, alphaQuality: 100 }).toFile(`${OUT}/mark-144.webp`);
await sharp(mark).resize(256, 256, { fit: "contain", background: clear }).png({ compressionLevel: 9 }).toFile(`${OUT}/mark-256.png`);
await sharp(await onDark(mark)).resize(144, 144, { fit: "contain", background: clear }).webp({ quality: 92, alphaQuality: 100 }).toFile(`${OUT}/mark-light-144.webp`);
await sharp(await onDark(lockup)).resize({ width: 900 }).webp({ quality: 92, alphaQuality: 100 }).toFile(`${OUT}/logo-lockup-light-900.webp`);
// Full English lockup, transparent (about page, print, partners).
await sharp(lockup).resize({ width: 900 }).webp({ quality: 92, alphaQuality: 100 }).toFile(`${OUT}/logo-lockup-900.webp`);
await sharp(lockup).resize({ width: 900 }).png({ compressionLevel: 9 }).toFile(`${OUT}/logo-lockup-900.png`);

// Favicons: Google wants a square that is a multiple of 48px.
writeFileSync("public/favicon-48.png", await square(48, 0.02, clear));
writeFileSync("public/favicon-96.png", await square(96, 0.02, clear));
// /favicon.ico (browsers ask for it by default): an ICO wrapping the 48px PNG.
{
  const png = await square(48, 0.02, clear);
  const head = Buffer.alloc(22);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
  head.writeUInt8(48, 6); head.writeUInt8(48, 7); head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
  head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
  writeFileSync("public/favicon.ico", Buffer.concat([head, png]));
}
writeFileSync("public/apple-touch-icon.png", await square(180, 0.12, white));
writeFileSync("public/icon-512.png", await square(512, 0.1, white));
// Schema.org Organization logo: raster, ≥112px, on white.
writeFileSync(`${OUT}/logo-schema-600.png`, await sharp(lockup).resize({ width: 560 })
  .extend({ top: 40, bottom: 40, left: 20, right: 20, background: white }).flatten({ background: "#ffffff" }).png().toBuffer());

// Share image: nursery photo with the lockup on a white card in the open sky (top end).
const card = await sharp(lockup).resize({ width: 300 }).flatten({ background: "#ffffff" }).extend({ top: 22, bottom: 22, left: 26, right: 26, background: white }).png().toBuffer();
const cm = await sharp(card).metadata();
const radius = 18;
const roundMask = Buffer.from(`<svg width="${cm.width}" height="${cm.height}"><rect width="100%" height="100%" rx="${radius}" fill="#fff"/></svg>`);
const rounded = await sharp(card).composite([{ input: roundMask, blend: "dest-in" }]).png().toBuffer();
await sharp(`${SRC}/og-photo.jpg`).resize(1200, 630, { fit: "cover" })
  .composite([{ input: rounded, top: 40, left: 1200 - cm.width - 40 }])
  .jpeg({ quality: 84, mozjpeg: true }).toFile("public/images/og-image.jpg");

console.log("brand assets written");
