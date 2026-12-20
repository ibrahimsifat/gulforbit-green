// Generates public/whatsapp-qr.svg and public/gulforbit-green.vcf from config
// values. Run after changing the phone, email or site: node scripts/make-contact-assets.mjs
import { writeFile } from "node:fs/promises";
import QRCode from "qrcode";

const PHONE_INTL = "+966532429504";
const WA = "966532429504";
const EMAIL = "info@gulforbitgreen.com";
const SITE = "https://gulforbitgreen.com";

const svg = await QRCode.toString(`https://wa.me/${WA}`, { type: "svg", margin: 1, color: { dark: "#0E3B2C", light: "#FFFFFF" }, errorCorrectionLevel: "M" });
await writeFile("public/whatsapp-qr.svg", svg);

const vcf = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:;Gulf Orbit Green;;;",
  "FN:Gulf Orbit Green - جلف أوربت جرين",
  "ORG:Gulf Orbit Company;Gulf Orbit Green",
  `TEL;TYPE=WORK,VOICE,CELL:${PHONE_INTL}`,
  `EMAIL;TYPE=WORK:${EMAIL}`,
  `URL:${SITE}`,
  "ADR;TYPE=WORK:;;;Riyadh;Riyadh Province;;Saudi Arabia",
  "NOTE:Trees, palms, seedlings, landscaping and irrigation for businesses and contractors. WhatsApp quotes.",
  "END:VCARD",
  "",
].join("\r\n");
await writeFile("public/gulforbit-green.vcf", vcf);
console.log("wrote public/whatsapp-qr.svg and public/gulforbit-green.vcf");
