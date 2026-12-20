// Writes public/llms.txt from the content files, so it never drifts from the site.
// Google ignores llms.txt (developers.google.com/search/docs/fundamentals/ai-optimization-guide);
// some other AI tools read it. Run: node --experimental-strip-types scripts/make-llms.mjs
import { writeFile } from "node:fs/promises";
import { SERVICES } from "../content/services.ts";
import { SPECIES, CATEGORY_LABEL } from "../content/species.ts";

const SITE = "https://gulforbitgreen.com";
const lines = [
  "# Gulf Orbit Green (جلف أوربت جرين)",
  "",
  "> Gulf Orbit Green supplies and plants seedlings, trees and palms, and carries out landscaping, irrigation, grass, tree relocation and maintenance for businesses and contractors in Riyadh, Al-Kharj and beyond (Saudi Arabia). It is a brand of Gulf Orbit Company (Commercial Registration 7023622322) and supplies from its own nursery in Riyadh.",
  "",
  "Arabic: نخدم الشركات والمقاولين داخل الرياض وخارجها. نوفر ونزرع الشتلات والأشجار والنخيل بمختلف أنواعها، وننفّذ أعمال تنسيق الحدائق وتركيب شبكات الري حسب احتياجات المشروع.",
  "",
  "## Key facts",
  `- Website: ${SITE} (Arabic) and ${SITE}/en (English)`,
  "- Phone and WhatsApp: +966 53 242 9504 (https://wa.me/966532429504)",
  "- Email: info@gulforbitgreen.com",
  "- Hours: Sunday–Thursday, 08:00–17:00 (Riyadh time)",
  "- Nursery: Riyadh. Delivery: Riyadh, Al-Kharj and beyond",
  "- Buyers: businesses and contractors (B2B). Quotations on request; no published price list",
  "- Process: send BOQ or species list → availability confirmed → itemised quote with photos of the selected trees before loading → phased delivery → optional planting, irrigation and photo-documented handover",
  "- Parent company: Gulf Orbit (https://www.gulforbit.sa), manpower and scaffolding supply to contractors",
  "",
  "## Services",
  ...SERVICES.map((s) => `- [${s.name.en}](${SITE}/en/services/${s.slug}): ${s.answer.en.split(". ")[0]}.`),
  "",
  "## Species we supply (sizes confirmed per request)",
  ...SPECIES.map((s) => `- [${s.en}${s.botanical ? ` (${s.botanical})` : ""} — ${s.ar}](${SITE}/en/trees/${s.slug}): ${CATEGORY_LABEL[s.category].en}.`),
  "",
  "## Key pages",
  `- [Request a quote](${SITE}/en/request-quote)`,
  `- [All species](${SITE}/en/trees)`,
  `- [Our nursery: photos and videos](${SITE}/en/nursery)`,
  `- [FAQ](${SITE}/en/faq)`,
  `- [Contact](${SITE}/en/contact)`,
  "",
];
await writeFile("public/llms.txt", lines.join("\n"));
console.log(`llms.txt: ${SERVICES.length} services, ${SPECIES.length} species`);
