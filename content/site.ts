import type { L } from "@/lib/i18n";
import type { Faq } from "./services";

export const UI = {
  nav: {
    home: { ar: "الرئيسية", en: "Home" },
    services: { ar: "الخدمات", en: "Services" },
    trees: { ar: "الأشجار والنباتات", en: "Trees & plants" },
    nursery: { ar: "مشتلنا", en: "Our nursery" },
    faq: { ar: "الأسئلة الشائعة", en: "FAQ" },
    about: { ar: "من نحن", en: "About" },
    contact: { ar: "تواصل معنا", en: "Contact" },
    quote: { ar: "اطلب عرض سعر", en: "Request a quote" },
  },
  whatsappCta: { ar: "اطلب عرض سعر عبر واتساب", en: "Request a quote on WhatsApp" },
  call: { ar: "اتصل", en: "Call" },
  mobile: { ar: "الجوال", en: "Mobile" },
  whatsapp: { ar: "واتساب", en: "WhatsApp" },
  learnMore: { ar: "تفاصيل الخدمة", en: "Service details" },
  includes: { ar: "ما تشمله الخدمة", en: "What's included" },
  forWhom: { ar: "لمن هذه الخدمة", en: "Who it's for" },
  sendUs: { ar: "ماذا ترسل لنا لعرض سعر دقيق", en: "What to send for an accurate quote" },
  related: { ar: "خدمات مرتبطة", en: "Related services" },
  faqTitle: { ar: "أسئلة شائعة", en: "Frequently asked questions" },
  processTitle: { ar: "كيف نعمل", en: "How we work" },
  otherLang: { ar: "English", en: "العربية" },
  skip: { ar: "تخطَّ إلى المحتوى", en: "Skip to content" },
  footerTagline: {
    ar: "توريد الشتلات والأشجار والنخيل وتنسيق الحدائق وتركيب شبكات الري للشركات والمقاولين في الرياض وخارجها.",
    en: "Seedling, tree and palm supply, landscaping and irrigation installation for businesses and contractors in Riyadh and beyond.",
  },
  legal: { privacy: { ar: "سياسة الخصوصية", en: "Privacy policy" }, terms: { ar: "الشروط والأحكام", en: "Terms" } },
  rights: { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },
};

export const HOME = {
  metaTitle: { ar: "توريد شتلات وأشجار ونخيل وتنسيق حدائق للشركات بالرياض", en: "Plant, Tree & Palm Supply and Landscaping in Riyadh" },
  metaDescription: {
    ar: "جلف أوربت جرين: توريد وزراعة الشتلات والأشجار والنخيل، وتنسيق الحدائق وتركيب شبكات الري للشركات والمقاولين في الرياض وخارجها. اطلب عرض سعر عبر واتساب.",
    en: "Gulf Orbit Green supplies and plants seedlings, trees and palms, and installs landscaping and irrigation for businesses and contractors in Riyadh and beyond.",
  },
  eyebrow: { ar: "للشركات والمقاولين", en: "For businesses and contractors" },
  h1: { ar: "توريد الشتلات والأشجار وتنسيق الحدائق للشركات", en: "Plant supply and landscaping for businesses" },
  answer: {
    ar: "نخدم الشركات والمقاولين داخل الرياض وخارجها. نوفر ونزرع الشتلات والأشجار والنخيل بمختلف أنواعها، وننفّذ أعمال تنسيق الحدائق وتركيب شبكات الري حسب احتياجات المشروع.",
    en: "We serve businesses and contractors in Riyadh and beyond. We supply and plant a wide range of seedlings, trees and palms, and provide landscaping and irrigation system installation tailored to your project.",
  },
  servicesTitle: { ar: "خدماتنا للمشاريع", en: "Our services for projects" },
  servicesIntro: {
    ar: "ست خدمات يمكن طلبها منفصلة أو معاً في طلب واحد، من توريد شتلة واحدة الصنف بكميات كبيرة إلى تنفيذ بند اللاندسكيب كاملاً مع الري.",
    en: "Six services you can order separately or together, from a large quantity of one species to the full landscape package with irrigation.",
  },
  proofTitle: { ar: "صور حقيقية من مشتلنا في الرياض", en: "Real photos from our nursery in Riyadh" },
  proofIntro: {
    ar: "نزرع ونرعى في مشتلنا بالرياض أشجار ظل ومزهرة وحمضيات في أحواض وأكياس زراعة على شبكات ري بالتنقيط. الصور حديثة وغير معدلة، ونرسل صور الأصناف المطلوبة قبل التوريد.",
    en: "At our nursery in Riyadh we grow shade, flowering and citrus trees in containers and grow bags on drip irrigation. The photos are recent and unedited, and we send photos of the requested species before delivery.",
  },
  whyTitle: { ar: "لماذا يتعامل معنا المقاولون", en: "Why contractors work with us" },
  why: [
    {
      h: { ar: "مورد واحد من الشتلة إلى الري", en: "One supplier from plant to irrigation" },
      p: { ar: "التوريد والزراعة وشبكة الري في طلب واحد، وجهة واحدة مسؤولة عن التنسيق في الموقع.", en: "Supply, planting and irrigation in one order, with one party coordinating on site." },
    },
    {
      h: { ar: "تسعير حسب المواصفة", en: "Priced to the specification" },
      p: { ar: "نسعّر حسب الصنف والمقاس والكمية في جدولك، ونقترح بدائل متاحة قبل البدء لا بعده.", en: "We price to the species, size and quantity in your schedule, and propose available alternatives before work starts, not after." },
    },
    {
      h: { ar: "صور قبل التحميل", en: "Photos before loading" },
      p: { ar: "ترى الأشجار المختارة قبل أن تصل إلى موقعك، فيقل الخلاف عند الاستلام.", en: "You see the selected trees before they reach your site, so there are fewer disputes at handover." },
    },
    {
      h: { ar: "الرياض وخارجها", en: "Riyadh and beyond" },
      p: { ar: "نخدم المشاريع في الرياض والخرج وخارجهما، ونخطط النقل حسب الكمية والموقع.", en: "We serve projects in Riyadh, Al-Kharj and beyond, and plan transport by quantity and location." },
    },
  ],
  ctaTitle: { ar: "عندك جدول كميات أو قائمة أصناف؟", en: "Have a BOQ or a species list?" },
  ctaBody: {
    ar: "أرسله على واتساب مع موقع المشروع والموعد المطلوب، ونرد بعرض سعر.",
    en: "Send it on WhatsApp with the site location and required date, and we reply with a quotation.",
  },
  waMessage: { ar: "مرحباً جلف أوربت جرين، أطلب عرض سعر لمشروع.", en: "Hello Gulf Orbit Green, I'd like a quote for a project." },
};

export const PROCESS: { h: L; p: L }[] = [
  { h: { ar: "أرسل الطلب", en: "Send your request" }, p: { ar: "جدول الكميات أو قائمة الأصناف والمقاسات والكميات وموقع المشروع.", en: "BOQ or species list with sizes, quantities and site location." } },
  { h: { ar: "نراجع ونقترح", en: "We review and advise" }, p: { ar: "نؤكد المتاح ونقترح بدائل للأصناف غير المتوفرة.", en: "We confirm availability and propose alternatives for unavailable species." } },
  { h: { ar: "عرض السعر والصور", en: "Quotation and photos" }, p: { ar: "عرض سعر بالبنود مع صور للأصناف المختارة.", en: "An itemised quotation with photos of the selected stock." } },
  { h: { ar: "التوريد والزراعة", en: "Delivery and planting" }, p: { ar: "توريد على دفعات حسب جاهزية الموقع، والزراعة والري عند الطلب.", en: "Phased delivery to site readiness, with planting and irrigation on request." } },
];

export const HOME_FAQS: Faq[] = [
  {
    q: { ar: "ما الخدمات التي تقدمها جلف أوربت جرين؟", en: "What does Gulf Orbit Green do?" },
    a: {
      ar: "نوفر ونزرع الشتلات والأشجار والنخيل بمختلف أنواعها، وننفّذ أعمال تنسيق الحدائق وتركيب شبكات الري حسب احتياجات المشروع.",
      en: "We supply and plant seedlings, trees and palms of many kinds, and carry out landscaping and irrigation installation to suit each project.",
    },
  },
  {
    q: { ar: "من عملاؤكم؟", en: "Who are your customers?" },
    a: { ar: "الشركات والمقاولون داخل الرياض وخارجها: مقاولو اللاندسكيب والبناء، والمطورون، والمجمعات، وإدارات المرافق. جلف أوربت جرين علامة تابعة لشركة جلف أوربت، التي تخدم المقاولين أيضاً في توريد العمالة والسقالات.", en: "Businesses and contractors in Riyadh and beyond: landscape and building contractors, developers, compounds and facility managers. Gulf Orbit Green is a brand of Gulf Orbit Company, which also serves contractors with manpower and scaffolding supply." },
  },
  {
    q: { ar: "كيف أطلب عرض سعر؟", en: "How do I request a quote?" },
    a: { ar: "أرسل على واتساب 053 242 9504 الأصناف والمقاسات والكميات وموقع المشروع والموعد، أو جدول الكميات مباشرة.", en: "Send the species, sizes, quantities, site location and date, or the BOQ itself, on WhatsApp +966 53 242 9504." },
  },
  {
    q: { ar: "هل تنشرون الأسعار؟", en: "Do you publish prices?" },
    a: { ar: "لا، لأن السعر يتغير بالصنف والمقاس والكمية والموقع. نرسل عرض سعر لكل طلب.", en: "No, because price depends on species, size, quantity and location. We send a quotation for each request." },
  },
  {
    q: { ar: "هل تخدمون مدناً خارج الرياض؟", en: "Do you serve cities outside Riyadh?" },
    a: { ar: "نعم، نخدم المشاريع في الرياض والخرج وخارجهما. أرسل موقع المشروع مع الطلب لنؤكد النقل والموعد.", en: "Yes, we serve projects in Riyadh, Al-Kharj and beyond. Include the site location in your request so we can confirm transport and timing." },
  },
  {
    q: { ar: "هل يمكن طلب التوريد فقط دون الزراعة؟", en: "Can I order supply only, without planting?" },
    a: { ar: "نعم، كل خدمة يمكن طلبها منفصلة أو مع غيرها.", en: "Yes, every service can be ordered on its own or combined." },
  },
];

/** Catalogue categories. Species pages are added only for species confirmed in stock (business-goals Q5). */
export const TREE_CATEGORIES: { slug: string; image: string; name: L; p: L; service: string }[] = [
  { slug: "shade-trees", image: "round-canopy-trees", service: "tree-supply", name: { ar: "أشجار الظل", en: "Shade trees" }, p: { ar: "للشوارع والمواقف والساحات والأسوار، بارتفاعات وأحجام مختلفة.", en: "For streets, car parks, plazas and boundaries, in a range of heights." } },
  { slug: "flowering-trees", image: "tecoma-yellow-flowers", service: "tree-supply", name: { ar: "الأشجار المزهرة والزينة", en: "Flowering & ornamental trees" }, p: { ar: "للمداخل والواجهات والجزر الوسطية.", en: "For entrances, frontages and medians." } },
  { slug: "citrus-fruit", image: "citrus-in-fruit", service: "tree-supply", name: { ar: "الحمضيات والأشجار المثمرة", en: "Citrus & fruit trees" }, p: { ar: "ليمون وبرتقال وحمضيات أخرى للمجمعات والحدائق.", en: "Lemon, orange and other citrus for compounds and gardens." } },
  { slug: "palms", image: "tall-shade-trees-drip", service: "palm-supply", name: { ar: "النخيل", en: "Palms" }, p: { ar: "نخيل زينة بأنواع وارتفاعات مختلفة.", en: "Ornamental palms of several types and heights." } },
  { slug: "shrubs", image: "small-leaf-trees", service: "plant-supply", name: { ar: "الشجيرات والأسيجة", en: "Shrubs & hedges" }, p: { ar: "للأسيجة والأحواض وتنسيق الممرات.", en: "For hedges, planters and walkways." } },
  { slug: "seedlings", image: "young-shade-trees", service: "plant-supply", name: { ar: "الشتلات", en: "Seedlings" }, p: { ar: "شتلات بكميات كبيرة لمشاريع التشجير.", en: "Seedlings in volume for planting programmes." } },
];

/** Gallery. Captions describe only what is visible in the photo. */
export const GALLERY: { image: string; alt: L }[] = [
  { image: "nursery-row-shade-trees", alt: { ar: "صفوف أشجار ظل في أحواض بالمشتل", en: "Rows of containerised shade trees at the nursery" } },
  { image: "trees-in-grow-bags", alt: { ar: "أشجار في أكياس زراعة قماشية", en: "Trees in fabric grow bags" } },
  { image: "citrus-in-fruit", alt: { ar: "شجرة حمضيات مثمرة في حوض", en: "Containerised citrus tree in fruit" } },
  { image: "tecoma-yellow-flowers", alt: { ar: "شجرة بأزهار صفراء", en: "Tree in yellow flower" } },
  { image: "drip-irrigated-rows", alt: { ar: "صفوف أشجار على شبكة ري بالتنقيط", en: "Tree rows on drip irrigation" } },
  { image: "feathery-shade-trees", alt: { ar: "أشجار ظل بأوراق ريشية", en: "Shade trees with feathery foliage" } },
  { image: "orange-tree-fruit", alt: { ar: "ثمار برتقال على الشجرة", en: "Oranges on the tree" } },
  { image: "grow-bags-pruned-trees", alt: { ar: "أشجار مقلمة في أكياس زراعة", en: "Pruned trees in grow bags" } },
  { image: "standard-shade-trees", alt: { ar: "أشجار ظل بساق مستقيمة ودعامات", en: "Clear-stem shade trees with stakes" } },
  { image: "yellow-flowering-canopy", alt: { ar: "تاج شجرة مزهرة باللون الأصفر", en: "Yellow flowering canopy" } },
  { image: "dense-canopy-trees", alt: { ar: "أشجار بتاج كثيف", en: "Trees with dense canopy" } },
  { image: "acacia-like-trees", alt: { ar: "أشجار بأوراق صغيرة", en: "Small-leaved trees" } },
];

/**
 * Species the owner confirmed in stock (list sent 2026-12-20, spellings confirmed
 * the same day). Botanical names only where the identification is certain;
 * "طلح ملحي" stays Arabic-only by owner decision. No water-need or size claims
 * until the owner supplies sizes.
 */
export const AVAILABLE_SPECIES: { slug: string; ar: string; en: string; botanical?: string; use: "shade" | "flowering"; form: "round" | "umbrella" | "oval" | "tiered" | "flowering"; flower?: string }[] = [
  { slug: "ash", ar: "لسان العصفور", en: "Ash tree", botanical: "Fraxinus", use: "shade", form: "oval" },
  { slug: "talh-malhi", ar: "طلح ملحي", en: "Talh Malhi (salt-tolerant Acacia)", use: "shade", form: "umbrella" },
  { slug: "acacia", ar: "أكاسيا", en: "Acacia", botanical: "Acacia", use: "shade", form: "umbrella" },
  { slug: "indian-almond", ar: "لوز هندي", en: "Indian almond", botanical: "Terminalia catappa", use: "shade", form: "tiered" },
  { slug: "prosopis", ar: "بروسوبس", en: "Prosopis", botanical: "Prosopis", use: "shade", form: "umbrella" },
  { slug: "neem", ar: "نيم", en: "Neem", botanical: "Azadirachta indica", use: "shade", form: "round" },
  { slug: "tecoma", ar: "تيكوما", en: "Tecoma", botanical: "Tecoma stans", use: "flowering", form: "flowering", flower: "#E9B949" },
  { slug: "jacaranda", ar: "جاكرندا", en: "Jacaranda", botanical: "Jacaranda mimosifolia", use: "flowering", form: "flowering", flower: "#9B7BD0" },
  { slug: "lebbek", ar: "لبخ (لبق)", en: "Lebbek tree", botanical: "Albizia lebbeck", use: "shade", form: "umbrella" },
];
