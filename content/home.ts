import type { L } from "@/lib/i18n";

/**
 * Home page copy for the v1 design (docs/design/DESIGN-PLAN.md §5).
 * Every claim here maps to an approved fact in docs/seo/business-goals.md
 * (F4–F14). test/content.test.mjs scans this file for banned phrases.
 */
export const HOME_V1 = {
  heroEyebrow: { ar: "من مشتلنا في الرياض إلى موقع مشروعك", en: "From our nursery in Riyadh to your site" },
  quick: {
    title: { ar: "ابدأ طلبك في ثوانٍ", en: "Start your request in seconds" },
    service: { ar: "الخدمة", en: "Service" },
    item: { ar: "الصنف أو البند", en: "Species or item" },
    itemPh: { ar: "مثال: نيم، تيكوما، شبكة ري…", en: "e.g. Neem, Tecoma, irrigation…" },
    qty: { ar: "الكمية", en: "Quantity" },
    city: { ar: "المدينة", en: "City" },
    cities: { ar: ["الرياض", "الخرج", "مدينة أخرى"], en: ["Riyadh", "Al-Kharj", "Another city"] },
    send: { ar: "أرسل على واتساب", en: "Send on WhatsApp" },
    note: { ar: "تُفتح المحادثة برسالة جاهزة، ويمكنك إرفاق جدول الكميات فيها.", en: "WhatsApp opens with a ready message; you can attach your BOQ there." },
  },
  trust: [
    { icon: "pin", t: { ar: "مشتلنا في الرياض", en: "Our nursery in Riyadh" }, s: { ar: "أشجار في أحواض وأكياس على ري بالتنقيط", en: "Trees in pots and grow bags on drip irrigation" } },
    { icon: "camera", t: { ar: "صور قبل التحميل", en: "Photos before loading" }, s: { ar: "ترى الأشجار المختارة قبل وصولها", en: "See the selected trees before they ship" } },
    { icon: "truck", t: { ar: "الرياض والخرج وخارجهما", en: "Riyadh, Al-Kharj and beyond" }, s: { ar: "نقل يُخطط حسب الكمية والموقع", en: "Transport planned to quantity and site" } },
    { icon: "building", t: { ar: "علامة تابعة لشركة جلف أوربت", en: "A brand of Gulf Orbit Company" }, s: { ar: "سجل تجاري 7023622322", en: "Commercial Registration 7023622322" } },
  ],
  servicesEyebrow: { ar: "الخدمات", en: "Services" },
  servicesTitle: { ar: "من الشتلة حتى آخر نقطة ري", en: "From the seedling to the last drip emitter" },
  servicesIntro: {
    ar: "خدمات توريد من مخزون المشتل: أشجار ونخيل وشتلات ونجيل وتربة، وخدمات تنفيذ في الموقع: زراعة وتنسيق وري ونقل أشجار وصيانة. اطلب واحدة أو اجمعها مع مورد واحد.",
    en: "Supply from nursery stock: trees, palms, seedlings, grass and soil. On-site work: planting, landscaping, irrigation, tree relocation and maintenance. Order one, or combine them with one supplier.",
  },
  supplyLabel: { ar: "التوريد", en: "Supply" },
  installLabel: { ar: "التنفيذ في الموقع", en: "On-site work" },
  allServices: { ar: "كل الخدمات", en: "All services" },
  speciesEyebrow: { ar: "متوفر الآن", en: "In stock now" },
  speciesTitle: { ar: "من أصناف مشتلنا", en: "From our nursery" },
  speciesIntro: {
    ar: "أضف الأصناف التي تحتاجها إلى قائمة الطلب، وحدد الكمية والمقاس، ثم أرسلها كرسالة واحدة. نؤكد المقاسات المتاحة مع صور حديثة.",
    en: "Add the species you need to your request list, set quantity and size, and send it as one message. We confirm available sizes with recent photos.",
  },
  speciesAll: { ar: "كل الأصناف", en: "All species" },
  use: { shade: { ar: "ظل", en: "Shade" }, flowering: { ar: "مزهرة", en: "Flowering" } },
  flowEyebrow: { ar: "طريقة العمل", en: "How it works" },
  flowTitle: { ar: "من مشتلنا إلى موقعك", en: "From our nursery to your site" },
  flow: [
    { icon: "boq", t: { ar: "أرسل جدول الكميات", en: "Send your BOQ" }, s: { ar: "أو قائمة الأصناف والمقاسات والكميات وموقع المشروع.", en: "Or a list of species, sizes, quantities and the site location." } },
    { icon: "tag", t: { ar: "نؤكد ونحجز", en: "We confirm and reserve" }, s: { ar: "نطابق الطلب مع المخزون ونقترح بديلاً لما لا يتوفر.", en: "We match the order to stock and propose alternatives for anything unavailable." } },
    { icon: "camera", t: { ar: "صور قبل التحميل", en: "Photos before loading" }, s: { ar: "نرسل صوراً حديثة للأشجار المختارة لتوافق عليها.", en: "We send recent photos of the selected trees for your approval." } },
    { icon: "truck", t: { ar: "التوريد على دفعات", en: "Phased delivery" }, s: { ar: "تصل كل دفعة عند جاهزية موقعها للزراعة.", en: "Each batch arrives when its area is ready for planting." } },
    { icon: "clipboard", t: { ar: "الزراعة والري والتسليم", en: "Planting, irrigation, handover" }, s: { ar: "عند الطلب، تُسلَّم كل منطقة موثقة بالصور.", en: "On request; each area is handed over with photos." } },
  ],
  bandTitle: { ar: "مشتلنا كما هو، بدون تعديل", en: "Our nursery as it is, unedited" },
  bandLink: { ar: "تجول في المشتل", en: "Walk through the nursery" },
  mapEyebrow: { ar: "نطاق الخدمة", en: "Where we work" },
  mapTitle: { ar: "الرياض والخرج وخارجهما", en: "Riyadh, Al-Kharj and beyond" },
  mapRows: [
    { t: { ar: "الرياض", en: "Riyadh" }, s: { ar: "مشتلنا، والتوريد والزراعة والري للمشاريع داخل المدينة.", en: "Our nursery, plus supply, planting and irrigation for projects across the city." } },
    { t: { ar: "الخرج", en: "Al-Kharj" }, s: { ar: "توريد وتنفيذ للمشاريع بالتنسيق مع فريق الموقع.", en: "Supply and installation coordinated with the site team." } },
    { t: { ar: "مدن أخرى", en: "Other cities" }, s: { ar: "حسب الكمية والموقع؛ أرسل موقع المشروع لنؤكد النقل والموعد.", en: "Depending on quantity and location; send the site location to confirm transport and timing." } },
  ],
  mapLabels: { riyadh: { ar: "الرياض · المشتل", en: "Riyadh · Nursery" }, kharj: { ar: "الخرج", en: "Al-Kharj" } },
  faqEyebrow: { ar: "أسئلة", en: "Questions" },
  ctaEyebrow: { ar: "جاهز للطلب؟", en: "Ready to order?" },
  ctaTitle: { ar: "أرسل جدول الكميات، ونرد بعرض سعر وصور", en: "Send your BOQ; we reply with a quote and photos" },
  ctaQuote: { ar: "صفحة طلب عرض السعر", en: "Request-a-quote page" },
} satisfies Record<string, unknown>;

export type HomeV1 = typeof HOME_V1;
export type Localized = L;
