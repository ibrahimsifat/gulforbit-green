import type { L } from "@/lib/i18n";

/**
 * The six service (money) pages. Both languages sit side by side so a missing
 * translation is a type error. Copy rules: docs/seo/business-goals.md
 * (no prices, no guarantees, no unevidenced claims; scripts/banned-claims.mjs
 * is run over this file by test/content.test.mjs).
 */
export type Faq = { q: L; a: L };

export type Service = {
  slug: string;
  icon: "sprout" | "trees" | "palm" | "shovel" | "flower" | "droplets" | "grass" | "shears" | "relocate" | "soil";
  image: string;
  /** Short name used in cards, nav and breadcrumbs. */
  name: L;
  /** <title> body (brand is appended when it fits). */
  metaTitle: L;
  metaDescription: L;
  h1: L;
  /** Direct answer, 40–60 words, shown under the H1. */
  answer: L;
  includes: L<string[]>;
  forWhom: L<string[]>;
  /** What to send for an accurate quote. */
  sendUs: L<string[]>;
  sections: { h: L; body: L }[];
  faqs: Faq[];
  related: string[];
  waMessage: L;
};

const CORE_SERVICES: Service[] = [
  {
    slug: "plant-supply",
    icon: "sprout",
    image: "young-shade-trees",
    name: { ar: "توريد الشتلات والنباتات", en: "Seedling & plant supply" },
    metaTitle: { ar: "توريد شتلات ونباتات للمشاريع في الرياض", en: "Seedling & Plant Supply for Projects in Riyadh" },
    metaDescription: {
      ar: "توريد شتلات وشجيرات ونباتات زينة ومغطيات تربة للشركات والمقاولين في الرياض وخارجها، حسب جدول الكميات ومقاسات المشروع. اطلب عرض سعر عبر واتساب.",
      en: "Seedlings, shrubs, ornamentals and ground cover for contractors and businesses in Riyadh and beyond, supplied to your plant schedule. Request a quote.",
    },
    h1: { ar: "توريد الشتلات والنباتات للمشاريع في الرياض", en: "Seedling and plant supply for projects in Riyadh" },
    answer: {
      ar: "جلف أوربت جرين تورّد الشتلات والشجيرات ونباتات الزينة ومغطيات التربة للشركات والمقاولين في الرياض وخارجها. أرسل لنا جدول النباتات أو قائمة الأصناف بالمقاسات والكميات وموقع المشروع، ونرد بعرض سعر وموعد توريد يناسب برنامج العمل.",
      en: "Gulf Orbit Green supplies seedlings, shrubs, ornamental plants and ground cover to businesses and contractors in Riyadh and beyond. Send your plant schedule or species list with sizes, quantities and site location, and we reply with a quotation and a delivery date that fits your programme.",
    },
    includes: {
      ar: ["شتلات أشجار الظل والزينة بأحجام مختلفة", "شجيرات للأسوار والأحواض والجزر الوسطية", "نباتات زينة ونباتات مزهرة موسمية", "مغطيات تربة ونجيل حسب الطلب", "التحميل والنقل إلى موقع المشروع", "الزراعة والري عند الحاجة ضمن نفس الطلب"],
      en: ["Shade and ornamental tree seedlings in a range of sizes", "Shrubs for hedges, planters and road medians", "Ornamental and seasonal flowering plants", "Ground cover and turf on request", "Loading and delivery to your site", "Planting and irrigation in the same order when needed"],
    },
    forWhom: {
      ar: ["مقاولو اللاندسكيب الرئيسيون ومقاولو الباطن", "المطورون العقاريون والمجمعات السكنية", "الشركات والمكاتب والمنشآت التجارية", "إدارات المرافق والصيانة"],
      en: ["Main and sub-contractors for landscape packages", "Real-estate developers and residential compounds", "Companies, offices and commercial sites", "Facility management teams"],
    },
    sendUs: {
      ar: ["أسماء الأصناف (عربي أو علمي) أو جدول النباتات من المخطط", "المقاس المطلوب لكل صنف: الارتفاع أو حجم الحوض/الكيس", "الكمية لكل صنف", "موقع المشروع (المدينة والحي)", "موعد التوريد المطلوب، وهل التوريد على دفعات", "هل تحتاج الزراعة والري أيضاً"],
      en: ["Species names (Arabic or botanical) or the plant schedule from the drawings", "Required size per species: height or pot/bag size", "Quantity per species", "Site location (city and district)", "Required delivery date, and whether delivery is phased", "Whether you also need planting and irrigation"],
    },
    sections: [
      {
        h: { ar: "كيف نسعّر طلب الشتلات", en: "How we price a plant order" },
        body: {
          ar: "سعر الشتلة يتحدد بالصنف والمقاس والكمية وموعد التوريد ومسافة الموقع. لذلك لا ننشر قائمة أسعار ثابتة، ونسعّر كل طلب على حدة. كلما كان الطلب أوضح (صنف، مقاس، كمية، موقع، تاريخ) كان عرض السعر أدق وأسرع، وقلّت المراسلات قبل البدء.",
          en: "A plant's price depends on species, size, quantity, delivery date and distance to site, so we do not publish a fixed price list; every order is priced on its own. The clearer the request (species, size, quantity, site, date), the more accurate and faster the quotation, with fewer messages before work starts.",
        },
      },
      {
        h: { ar: "أصناف تناسب مناخ الرياض", en: "Species suited to Riyadh's climate" },
        body: {
          ar: "في المشاريع العامة والتجارية يتجه الطلب إلى الأصناف المحلية والمتحملة للحرارة وقليلة الاستهلاك للماء، مثل السدر والطلح والسمر والغاف، إلى جانب أشجار وشجيرات الزينة المعروفة في المدينة. إذا لم يكن الصنف محدداً في المخطط، نقترح بدائل متاحة بنفس الاستخدام (ظل، سياج، زينة) ونوضح الفرق في الحجم واحتياج الماء.",
          en: "Public and commercial projects increasingly specify native, heat-tolerant, low-water species such as Sidr, Talh, Samr and Ghaf, alongside the ornamental trees and shrubs common in the city. If a species is not fixed in the drawings, we suggest available alternatives for the same use (shade, hedge, ornamental) and explain the difference in size and water need.",
        },
      },
      {
        h: { ar: "الاستلام في الموقع", en: "Receiving plants on site" },
        body: {
          ar: "ننصح بفحص كل دفعة عند الاستلام: مطابقة الصنف والعدد، والارتفاع والحجم مقابل الطلب، وسلامة الجذور والتربة داخل الحوض أو الكيس، وخلو الأوراق من الآفات الظاهرة. التوريد على دفعات حسب تقدم العمل يقلل بقاء النباتات في الموقع دون زراعة، خاصة في أشهر الصيف.",
          en: "We recommend checking every load on arrival: species and count, height and size against the order, a sound root ball inside the pot or bag, and no visible pests on the foliage. Phased deliveries that follow site progress reduce the time plants wait unplanted on site, especially in the summer months.",
        },
      },
      {
        h: { ar: "التوريد للمشاريع خارج الرياض", en: "Supplying projects outside Riyadh" },
        body: {
          ar: "للمشاريع خارج الرياض نخطط الشحنة حسب المسافة وحجم النباتات وعددها، ونحدد موعد الوصول مع فريق الموقع مسبقاً حتى يكون التنزيل والري جاهزين. الشحنات البعيدة تُغطّى وتُروى قبل التحميل لتقليل الجفاف أثناء الطريق، ويُفضّل وصولها في الصباح.",
          en: "For projects outside Riyadh we plan each load by distance, plant size and quantity, and agree the arrival time with the site team in advance so offloading and watering are ready. Long-distance loads are covered and watered before loading to reduce drying on the road, and are best scheduled to arrive in the morning.",
        },
      },
    ],
    faqs: [
      {
        q: { ar: "هل تورّدون للشركات فقط؟", en: "Do you only supply businesses?" },
        a: { ar: "نخدم الشركات والمقاولين بشكل أساسي، ونسعّر حسب الكميات ومتطلبات المشروع. إذا كان طلبك صغيراً، راسلنا على واتساب ونخبرك إن كان مناسباً.", en: "We mainly serve businesses and contractors and price by quantity and project requirements. If your order is small, message us on WhatsApp and we will tell you whether it fits." },
      },
      {
        q: { ar: "هل يمكن التوريد خارج الرياض؟", en: "Can you deliver outside Riyadh?" },
        a: { ar: "نعم، نخدم المشاريع داخل الرياض وخارجها. أرسل موقع المشروع مع الطلب لنحدد طريقة النقل وموعد الوصول.", en: "Yes, we serve projects in Riyadh and beyond. Send the site location with your request so we can plan transport and the arrival date." },
      },
      {
        q: { ar: "ماذا أرسل لأحصل على عرض سعر دقيق؟", en: "What should I send for an accurate quote?" },
        a: { ar: "الأصناف والمقاسات والكميات وموقع المشروع وموعد التوريد. جدول النباتات من المخطط أو جدول الكميات هو الأفضل.", en: "Species, sizes, quantities, site location and delivery date. The plant schedule from the drawings or a bill of quantities is best." },
      },
      {
        q: { ar: "هل تنشرون قائمة أسعار؟", en: "Do you publish a price list?" },
        a: { ar: "لا، لأن السعر يتغير بالمقاس والكمية والموسم والموقع. نرسل عرض سعر لكل طلب.", en: "No, because price changes with size, quantity, season and location. We send a quotation for each request." },
      },
      {
        q: { ar: "هل تقترحون بدائل إذا لم يتوفر صنف؟", en: "Do you suggest alternatives if a species is unavailable?" },
        a: { ar: "نعم، نقترح صنفاً بديلاً بنفس الاستخدام والحجم التقريبي ونوضح الفرق، والقرار النهائي للمقاول أو الاستشاري.", en: "Yes. We suggest an alternative with the same use and similar size and explain the difference; the final decision stays with the contractor or consultant." },
      },
      {
        q: { ar: "هل يمكنكم زراعة الشتلات بعد توريدها؟", en: "Can you plant what you supply?" },
        a: { ar: "نعم، نوفر الزراعة وتركيب شبكات الري ضمن نفس الطلب حسب احتياج المشروع.", en: "Yes. Planting and irrigation installation can be included in the same order, depending on the project." },
      },
    ],
    related: ["tree-supply", "tree-planting", "irrigation"],
    waMessage: { ar: "مرحباً، أطلب عرض سعر لتوريد شتلات ونباتات لمشروع.", en: "Hello, I'd like a quote for seedling and plant supply for a project." },
  },
  {
    slug: "tree-supply",
    icon: "trees",
    image: "standard-shade-trees",
    name: { ar: "توريد الأشجار للمشاريع", en: "Tree supply for projects" },
    metaTitle: { ar: "توريد أشجار للمشاريع بالرياض | أشجار ظل وزينة", en: "Tree Supply for Projects in Riyadh | Shade Trees" },
    metaDescription: {
      ar: "توريد أشجار ظل وزينة وأشجار مثمرة بالجملة للمقاولين والشركات في الرياض وخارجها، بالأحجام والمواصفات المطلوبة في جدول الكميات. اطلب عرض سعر.",
      en: "Shade, ornamental and fruit trees supplied in volume to contractors and businesses in Riyadh and beyond, to the sizes in your BOQ. Request a quote.",
    },
    h1: { ar: "توريد الأشجار للمشاريع في الرياض وخارجها", en: "Tree supply for projects in Riyadh and beyond" },
    answer: {
      ar: "تورّد جلف أوربت جرين أشجار الظل وأشجار الزينة والمزهرة والحمضيات للمقاولين والشركات بالكميات التي يحتاجها المشروع. حدّد الصنف والارتفاع وحجم الحوض أو الكيس والكمية وموقع المشروع، ونرسل عرض سعر مع صور حديثة للأشجار قبل التحميل.",
      en: "Gulf Orbit Green supplies shade trees, ornamental and flowering trees and citrus to contractors and businesses in the quantities a project needs. Specify species, height, pot or bag size, quantity and site location, and we send a quotation with recent photos of the trees before loading.",
    },
    includes: {
      ar: ["أشجار ظل للشوارع والمواقف والساحات", "أشجار زينة ومزهرة للمداخل والواجهات", "أشجار حمضيات ومثمرة للمجمعات والحدائق", "أشجار في أحواض بلاستيكية أو أكياس زراعة", "صور الأشجار قبل التحميل للموافقة", "النقل والتنزيل في الموقع، والزراعة عند الطلب"],
      en: ["Shade trees for streets, car parks and plazas", "Ornamental and flowering trees for entrances and frontages", "Citrus and fruit trees for compounds and gardens", "Trees in plastic containers or fabric grow bags", "Photos of the trees before loading, for approval", "Delivery and offloading on site, planting on request"],
    },
    forWhom: {
      ar: ["مقاولو الطرق والبنية التحتية الذين لديهم بند تشجير", "مقاولو اللاندسكيب الرئيسيون ومقاولو الباطن", "المطورون والمجمعات السكنية والتجارية", "المدارس والمستشفيات والمرافق الحكومية عبر مقاوليها"],
      en: ["Road and infrastructure contractors with a planting item", "Main and sub-contractors for landscape packages", "Developers, residential and commercial compounds", "Schools, hospitals and public facilities through their contractors"],
    },
    sendUs: {
      ar: ["الصنف لكل بند (ويفضّل الاسم العلمي)", "الارتفاع الكلي أو ارتفاع الساق، وقطر الجذع إن كان محدداً", "نوع وحجم الحوض أو الكيس", "الكمية لكل صنف وهل التوريد على دفعات", "موقع المشروع وطريقة الوصول للشاحنة", "تاريخ الحاجة، وهل تشمل الزراعة والري"],
      en: ["Species per line item (botanical name preferred)", "Overall height or clear-stem height, and trunk girth if specified", "Container type and size, or grow-bag size", "Quantity per species and whether delivery is phased", "Site location and truck access", "Date needed, and whether planting and irrigation are included"],
    },
    sections: [
      {
        h: { ar: "المواصفات التي تحدد الشجرة", en: "The specifications that define a tree" },
        body: {
          ar: "الشجرة في جدول الكميات لا تُعرّف بالاسم فقط. المواصفة المكتملة تشمل الصنف، والارتفاع الكلي، وارتفاع الساق النظيف، وقطر أو محيط الجذع، وعرض التاج، وحجم الحوض أو الكيس. كل بند ناقص يفتح باب الاختلاف عند الاستلام، لذلك نطابق عرض السعر مع هذه البنود ونوضح ما هو متاح فعلاً.",
          en: "A tree in a bill of quantities is not defined by its name alone. A complete specification covers species, overall height, clear-stem height, trunk girth or calliper, canopy spread and container or bag size. Each missing item is a reason for disagreement at handover, so we match the quotation to these items and state what is actually available.",
        },
      },
      {
        h: { ar: "الأحواض أم أكياس الزراعة", en: "Containers or grow bags" },
        body: {
          ar: "تُورَّد الأشجار في أحواض بلاستيكية أو في أكياس زراعة قماشية. الكيس يساعد على تكوين جذور ليفية كثيفة ويخفف الوزن عند النقل، والحوض البلاستيكي يحمي الكتلة الجذرية في التحميل والتخزين المؤقت في الموقع. نوضح في عرض السعر نوع الوعاء لكل صنف.",
          en: "Trees are supplied in plastic containers or fabric grow bags. A grow bag encourages a dense, fibrous root system and is lighter to move; a plastic container protects the root ball during loading and short-term storage on site. The quotation states the container type for each species.",
        },
      },
      {
        h: { ar: "قبل التحميل وبعد الوصول", en: "Before loading and after arrival" },
        body: {
          ar: "نرسل صوراً حديثة للأشجار المختارة قبل التحميل ليوافق عليها المقاول أو الاستشاري. عند الوصول، افحص العدد والصنف والارتفاع وسلامة الجذع والجذور. في الصيف ننصح بالتوريد على دفعات متقاربة مع جاهزية الحفر والري، حتى لا تبقى الأشجار مكشوفة في الموقع.",
          en: "We send recent photos of the selected trees before loading so the contractor or consultant can approve them. On arrival, check count, species, height and the condition of trunk and roots. In summer we recommend close, phased deliveries that match pit and irrigation readiness, so trees are not left exposed on site.",
        },
      },
      {
        h: { ar: "أخطاء شائعة في طلبات الأشجار", en: "Common mistakes in tree orders" },
        body: {
          ar: "من الأخطاء المتكررة: طلب الشجرة بالارتفاع فقط دون حجم الوعاء، أو خلط الارتفاع الكلي بارتفاع الساق، أو طلب كامل الكمية دفعة واحدة قبل جاهزية الجور والري. توضيح هذه النقاط في الطلب الأول يوفر أياماً من المراسلات ويمنع الخلاف عند الاستلام.",
          en: "Frequent mistakes include ordering a tree by height only without the container size, confusing overall height with clear-stem height, and calling off the full quantity before pits and irrigation are ready. Clarifying these points in the first request saves days of messages and prevents disputes at handover.",
        },
      },
    ],
    faqs: [
      {
        q: { ar: "ما أنواع الأشجار التي تورّدونها؟", en: "Which trees do you supply?" },
        a: { ar: "أشجار ظل وزينة ومزهرة وحمضيات بأنواع مختلفة. أرسل قائمتك ونؤكد المتاح بالمقاسات المطلوبة أو نقترح بديلاً.", en: "Shade, ornamental, flowering and citrus trees of many kinds. Send your list and we confirm what is available in the required sizes or suggest an alternative." },
      },
      {
        q: { ar: "هل ترسلون صور الأشجار قبل التوريد؟", en: "Do you send photos before delivery?" },
        a: { ar: "نعم، نرسل صوراً حديثة للأشجار المختارة قبل التحميل للموافقة.", en: "Yes, we send recent photos of the selected trees before loading, for approval." },
      },
      {
        q: { ar: "هل يمكن التوريد على دفعات؟", en: "Can delivery be phased?" },
        a: { ar: "نعم، ونفضّله في المشاريع الكبيرة وفي الصيف، بحيث يصل كل جزء عند جاهزية موقعه للزراعة.", en: "Yes, and we prefer it on large projects and in summer, so each batch arrives when its area is ready for planting." },
      },
      {
        q: { ar: "هل تزرعون الأشجار بعد توريدها؟", en: "Do you plant the trees as well?" },
        a: { ar: "نعم، نوفر حفر الجور والزراعة والتدعيم وربط الري ضمن نفس الطلب.", en: "Yes. Pit excavation, planting, staking and irrigation connection can be part of the same order." },
      },
      {
        q: { ar: "هل لديكم أشجار محلية قليلة الاستهلاك للماء؟", en: "Do you have native, low-water trees?" },
        a: { ar: "أرسل الأصناف المطلوبة ونؤكد التوفر. الأصناف المحلية مثل السدر والطلح والغاف مطلوبة بكثرة في مشاريع الرياض.", en: "Send the species you need and we confirm availability. Native species such as Sidr, Talh and Ghaf are in high demand on Riyadh projects." },
      },
      {
        q: { ar: "كيف أطلب عرض سعر؟", en: "How do I request a quote?" },
        a: { ar: "أرسل جدول الكميات أو قائمة الأصناف على واتساب 053 242 9504 مع موقع المشروع والموعد.", en: "Send the BOQ or species list on WhatsApp +966 53 242 9504 with the site location and date." },
      },
    ],
    related: ["tree-planting", "palm-supply", "plant-supply"],
    waMessage: { ar: "مرحباً، أطلب عرض سعر لتوريد أشجار لمشروع.", en: "Hello, I'd like a quote for tree supply for a project." },
  },
  {
    slug: "palm-supply",
    icon: "palm",
    image: "tall-shade-trees-drip",
    name: { ar: "توريد النخيل", en: "Palm supply" },
    metaTitle: { ar: "توريد نخيل للمشاريع في الرياض | نخيل زينة", en: "Palm Supply for Projects in Riyadh" },
    metaDescription: {
      ar: "توريد نخيل زينة ونخيل بأنواع مختلفة للمقاولين والشركات في الرياض وخارجها، بالارتفاعات المطلوبة، مع النقل والزراعة عند الطلب. اطلب عرض سعر عبر واتساب.",
      en: "Ornamental palms supplied to contractors and businesses in Riyadh and beyond, at the heights you specify, with delivery and planting on request.",
    },
    h1: { ar: "توريد النخيل للمشاريع في الرياض", en: "Palm supply for projects in Riyadh" },
    answer: {
      ar: "تورّد جلف أوربت جرين النخيل بأنواعه للشركات والمقاولين في الرياض وخارجها، بالارتفاعات والكميات التي يحددها المشروع، مع النقل والزراعة عند الطلب. أرسل نوع النخيل وارتفاع الجذع والكمية وموقع المشروع للحصول على عرض سعر.",
      en: "Gulf Orbit Green supplies palms of several kinds to businesses and contractors in Riyadh and beyond, at the heights and quantities the project specifies, with delivery and planting on request. Send the palm type, trunk height, quantity and site location for a quotation.",
    },
    includes: {
      ar: ["نخيل زينة للمداخل والأسوار والممرات", "النخيل بأنواع مختلفة حسب المخطط", "تحديد الارتفاع بالجذع أو الارتفاع الكلي", "التحميل بالمعدات المناسبة والنقل للموقع", "الزراعة والتدعيم وربط الري عند الطلب"],
      en: ["Ornamental palms for entrances, boundary walls and walkways", "Palms of different types to the drawings", "Height specified as trunk height or overall height", "Loading with suitable equipment and delivery to site", "Planting, bracing and irrigation connection on request"],
    },
    forWhom: {
      ar: ["مقاولو اللاندسكيب للفلل والمجمعات والمنتجعات", "المطورون والمشاريع التجارية والفندقية", "الشركات التي تجدد واجهاتها ومداخلها"],
      en: ["Landscape contractors for villas, compounds and resorts", "Developers, commercial and hospitality projects", "Companies refreshing frontages and entrances"],
    },
    sendUs: {
      ar: ["نوع النخيل المطلوب", "ارتفاع الجذع أو الارتفاع الكلي لكل بند", "الكمية", "موقع المشروع وإمكانية دخول الرافعة أو الشاحنة", "هل تحتاج الزراعة والتدعيم والري"],
      en: ["Palm type required", "Trunk height or overall height per item", "Quantity", "Site location and access for a crane or truck", "Whether you need planting, bracing and irrigation"],
    },
    sections: [
      {
        h: { ar: "قبل طلب النخيل لمشروع عام", en: "Before ordering palms for a public site" },
        body: {
          ar: "توجد اشتراطات تخص زراعة النخيل في بعض المواقع العامة كالطرق والحدائق العامة للحد من انتشار سوسة النخيل. قبل الطلب، تأكد من مواصفات المشروع واشتراطات الجهة المالكة، ونحن نساعدك بمقترح بديل إذا لم يكن النخيل مسموحاً في الموقع.",
          en: "Some public locations, such as roads and public parks, have rules on palm planting to limit the spread of the red palm weevil. Before ordering, check the project specification and the owner's requirements; we can suggest an alternative if palms are not allowed on that site.",
        },
      },
      {
        h: { ar: "الارتفاع والنقل", en: "Height and transport" },
        body: {
          ar: "يُحدد النخيل عادة بارتفاع الجذع، وتختلف طريقة التحميل والنقل حسب الارتفاع والوزن. لذلك نسأل عن الارتفاع ومدخل الموقع قبل التسعير، لتحديد الشاحنة والمعدات المناسبة وتجنب التأخير يوم التوريد.",
          en: "Palms are usually specified by trunk height, and loading and transport depend on height and weight. We therefore ask for the height and site access before pricing, so the right truck and equipment are planned and delivery day is not delayed.",
        },
      },
      {
        h: { ar: "ماذا تفحص في النخلة عند الاستلام", en: "What to check on a palm at delivery" },
        body: {
          ar: "عند وصول النخيل افحص: سلامة الجذع من الثقوب والإفرازات والتشققات، وقلب النخلة (الجمارة) وأن السعف الأوسط حي، وتماسك كتلة الجذور والتربة حولها، ومطابقة الارتفاع للطلب. يُربط السعف عادة أثناء النقل لحمايته، ويُفك تدريجياً بعد الزراعة والري.",
          en: "When palms arrive, check the trunk for holes, oozing and splits, that the crown and central fronds are alive, that the root ball and surrounding soil hold together, and that height matches the order. Fronds are usually tied up for transport to protect them and released gradually after planting and watering.",
        },
      },
      {
        h: { ar: "بعد الزراعة", en: "After planting" },
        body: {
          ar: "تحتاج النخلة المنقولة إلى ري منتظم وغزير في الأسابيع الأولى، وتدعيم يمنع ميلانها مع الرياح حتى تثبت جذورها. ننصح بمتابعة الري يومياً في الصيف خلال الفترة الأولى، وبفحص الدعامات بعد أي رياح قوية.",
          en: "A transplanted palm needs regular, generous watering in the first weeks and bracing to stop it leaning in the wind until its roots establish. We recommend daily irrigation checks in summer during this period, and checking the braces after any strong wind.",
        },
      },
    ],
    faqs: [
      {
        q: { ar: "ما أنواع النخيل المتاحة؟", en: "Which palm types are available?" },
        a: { ar: "أرسل الأنواع والارتفاعات المطلوبة ونؤكد المتاح وقت الطلب.", en: "Send the types and heights you need and we confirm availability at the time of order." },
      },
      {
        q: { ar: "كيف يُقاس ارتفاع النخلة؟", en: "How is palm height measured?" },
        a: { ar: "غالباً بارتفاع الجذع من سطح التربة حتى بداية السعف، وبعض المخططات تحدد الارتفاع الكلي. وضّح أيهما في طلبك.", en: "Usually as trunk height from soil level to the base of the fronds; some drawings use overall height. State which one in your request." },
      },
      {
        q: { ar: "هل تزرعون النخيل وتدعمونه؟", en: "Do you plant and brace palms?" },
        a: { ar: "نعم، الزراعة والتدعيم وربط الري متاحة ضمن الطلب.", en: "Yes, planting, bracing and irrigation connection are available as part of the order." },
      },
      {
        q: { ar: "هل يمكن زراعة النخيل في أي موقع؟", en: "Can palms be planted on any site?" },
        a: { ar: "بعض المواقع العامة لها اشتراطات خاصة بالنخيل. تأكد من مواصفات المشروع والجهة المالكة قبل الطلب.", en: "Some public sites have specific palm rules. Check the project specification and the owner's requirements before ordering." },
      },
      {
        q: { ar: "هل توردون خارج الرياض؟", en: "Do you deliver outside Riyadh?" },
        a: { ar: "نعم، نخدم المشاريع داخل الرياض وخارجها حسب الكمية والموقع.", en: "Yes, we serve projects in Riyadh and beyond, depending on quantity and location." },
      },
      {
        q: { ar: "ما أفضل وقت لزراعة النخيل؟", en: "When is the best time to plant palms?" },
        a: { ar: "يمكن الزراعة على مدار السنة مع ري منتظم، لكن الأشهر الأقل حرارة تقلل الإجهاد على النخلة بعد النقل.", en: "Palms can be planted year-round with regular irrigation, but cooler months reduce stress on the palm after transplanting." },
      },
    ],
    related: ["tree-supply", "tree-planting", "landscaping"],
    waMessage: { ar: "مرحباً، أطلب عرض سعر لتوريد نخيل لمشروع.", en: "Hello, I'd like a quote for palm supply for a project." },
  },
  {
    slug: "tree-planting",
    icon: "shovel",
    image: "drip-irrigated-rows",
    name: { ar: "زراعة الأشجار والنخيل", en: "Tree & palm planting" },
    metaTitle: { ar: "زراعة أشجار ونخيل للمشاريع في الرياض", en: "Tree & Palm Planting for Projects in Riyadh" },
    metaDescription: {
      ar: "زراعة الأشجار والنخيل والشتلات للمشاريع: حفر الجور، تجهيز التربة، الزراعة، التدعيم وربط الري، للمقاولين والشركات في الرياض وخارجها. اطلب عرض سعر.",
      en: "Tree, palm and seedling planting for projects in Riyadh: pits, soil mix, planting, staking and irrigation connection for contractors and businesses.",
    },
    h1: { ar: "زراعة الأشجار والنخيل للمشاريع", en: "Tree and palm planting for projects" },
    answer: {
      ar: "تنفّذ جلف أوربت جرين زراعة الأشجار والنخيل والشتلات في مواقع المشاريع: حفر الجور، وتجهيز خلطة التربة، والزراعة، والتدعيم، وربط كل شجرة بشبكة الري. نزرع ما نورّده، ويمكننا زراعة نباتات يوفرها المقاول حسب الاتفاق.",
      en: "Gulf Orbit Green plants trees, palms and seedlings on project sites: pit excavation, soil mix preparation, planting, staking, and connecting each tree to the irrigation network. We plant what we supply, and can plant stock provided by the contractor by agreement.",
    },
    includes: {
      ar: ["حفر الجور بالمقاسات المحددة", "تجهيز خلطة التربة والسماد العضوي حسب المواصفة", "الزراعة على المنسوب الصحيح", "التدعيم بالدعامات والأربطة", "الري الأول وربط الشجرة بشبكة الري", "تسليم موثق بالصور لكل منطقة"],
      en: ["Pit excavation to the specified size", "Soil mix and organic amendment to the specification", "Planting at the correct level", "Staking with stakes and ties", "First watering and connection to the irrigation network", "Handover documented with photos per area"],
    },
    forWhom: {
      ar: ["المقاولون الرئيسيون الذين يسندون بند الزراعة", "مشاريع التشجير وتطوير الأحياء عبر مقاوليها", "الشركات والمجمعات التي تزرع مواقعها"],
      en: ["Main contractors subletting the planting item", "Afforestation and neighbourhood greening projects through their contractors", "Companies and compounds planting their own sites"],
    },
    sendUs: {
      ar: ["مخطط الزراعة أو عدد الأشجار وأنواعها", "مقاس الجورة وخلطة التربة إن كانت محددة", "هل النباتات منّا أم من المقاول", "حالة الموقع: هل الري جاهز، وطبيعة التربة", "موقع المشروع والجدول الزمني"],
      en: ["Planting plan, or tree count and species", "Pit size and soil mix if specified", "Whether plants come from us or the contractor", "Site status: is irrigation ready, and soil type", "Site location and programme"],
    },
    sections: [
      {
        h: { ar: "لماذا تموت الأشجار بعد الزراعة", en: "Why trees fail after planting" },
        body: {
          ar: "أكثر أسباب خسارة الأشجار في المشاريع: زراعة الشجرة أعمق أو أعلى من منسوبها، وجورة صغيرة في تربة صلبة، وتأخر الري الأول، ونقص التدعيم في مواقع الرياح. نعالج هذه النقاط في كل منطقة قبل تسليمها.",
          en: "The most common causes of tree loss on projects are planting too deep or too high, a small pit in hard ground, a late first watering, and missing stakes on windy sites. We address each of these in every area before handing it over.",
        },
      },
      {
        h: { ar: "الزراعة في صيف الرياض", en: "Planting in Riyadh's summer" },
        body: {
          ar: "الزراعة في الصيف ممكنة بشروط: توريد على دفعات قصيرة، وزراعة في الصباح الباكر أو المساء، وري أول مباشرة بعد الزراعة، وشبكة ري جاهزة قبل وصول الأشجار. إذا لم تكن الشبكة جاهزة، نرتب الري المؤقت حتى ربطها.",
          en: "Summer planting is possible under conditions: short phased deliveries, planting early in the morning or in the evening, a first watering right after planting, and an irrigation network ready before trees arrive. If the network is not ready, we arrange temporary watering until it is connected.",
        },
      },
      {
        h: { ar: "تسلسل العمل في الموقع", en: "The sequence on site" },
        body: {
          ar: "نبدأ بتحديد مواقع الأشجار على الأرض حسب المخطط، ثم حفر الجور وفحص تصريف الماء فيها، ثم تجهيز خلطة التربة. بعدها تُنزَّل الأشجار قرب جورها، وتُزرع على منسوبها الصحيح، وتُردم وتُدك التربة حولها، ثم تُدعّم وتُروى مباشرة. في النهاية تُربط بشبكة الري ونوثّق المنطقة بالصور قبل تسليمها.",
          en: "We start by setting out tree positions on the ground from the drawing, then dig the pits and check them for drainage, then prepare the soil mix. Trees are then placed next to their pits, planted at the correct level, backfilled and firmed, staked and watered straight away. Finally they are connected to the irrigation network and the area is documented with photos before handover.",
        },
      },
    ],
    faqs: [
      {
        q: { ar: "هل تزرعون نباتات لم تورّدوها؟", en: "Do you plant stock you didn't supply?" },
        a: { ar: "نعم حسب الاتفاق، بعد فحص حالة النباتات قبل البدء.", en: "Yes, by agreement, after checking the condition of the plants before we start." },
      },
      {
        q: { ar: "ما مقاس الجورة المناسب؟", en: "What pit size is right?" },
        a: { ar: "يتبع مواصفة المشروع، وكقاعدة عامة تكون الجورة أعرض من الكتلة الجذرية بوضوح وبعمق يحافظ على منسوب الشجرة.", en: "It follows the project specification; as a rule the pit is clearly wider than the root ball and deep enough to keep the tree at its original level." },
      },
      {
        q: { ar: "هل تشمل الزراعة ربط الري؟", en: "Does planting include irrigation connection?" },
        a: { ar: "نعم إذا كانت الشبكة قائمة، ويمكننا تركيب الشبكة أيضاً.", en: "Yes if the network exists, and we can install the network as well." },
      },
      {
        q: { ar: "هل يمكن الزراعة في الصيف؟", en: "Can you plant in summer?" },
        a: { ar: "نعم مع توريد على دفعات وري فوري وتوقيت زراعة مناسب.", en: "Yes, with phased deliveries, immediate watering and suitable planting hours." },
      },
      {
        q: { ar: "هل تقدمون صيانة بعد الزراعة؟", en: "Do you offer maintenance after planting?" },
        a: { ar: "راسلنا بتفاصيل المشروع ومدة الصيانة المطلوبة ونرد بما يمكن تقديمه.", en: "Send us the project details and the maintenance period you need and we will reply with what we can provide." },
      },
      {
        q: { ar: "كم شجرة تزرعون في اليوم؟", en: "How many trees can you plant per day?" },
        a: { ar: "يعتمد على حجم الأشجار وحالة الموقع والتربة. نحدد البرنامج بعد معرفة التفاصيل.", en: "It depends on tree size, site status and soil. We set the programme once we know the details." },
      },
    ],
    related: ["tree-supply", "irrigation", "landscaping"],
    waMessage: { ar: "مرحباً، أطلب عرض سعر لزراعة أشجار في مشروع.", en: "Hello, I'd like a quote for tree planting on a project." },
  },
  {
    slug: "landscaping",
    icon: "flower",
    image: "yellow-flowering-canopy",
    name: { ar: "تنسيق الحدائق للمشاريع", en: "Project landscaping" },
    metaTitle: { ar: "تنسيق حدائق للمشاريع والشركات في الرياض", en: "Landscaping for Projects & Businesses in Riyadh" },
    metaDescription: {
      ar: "تنفيذ أعمال تنسيق الحدائق (اللاندسكيب) للشركات والمقاولين والمجمعات في الرياض وخارجها: توريد وزراعة وري ومسطحات خضراء حسب المخطط. اطلب عرض سعر.",
      en: "Softscape landscaping for businesses, contractors and compounds in Riyadh and beyond: plant supply, planting, irrigation and green areas. Get a quote.",
    },
    h1: { ar: "تنسيق الحدائق للمشاريع والشركات", en: "Landscaping for projects and businesses" },
    answer: {
      ar: "تنفّذ جلف أوربت جرين أعمال تنسيق الحدائق للشركات والمقاولين والمجمعات في الرياض وخارجها: توريد النباتات والأشجار، والزراعة، والمسطحات الخضراء، وتركيب شبكات الري، وفق مخططات المشروع أو حسب احتياج الموقع. نعمل مقاولاً رئيسياً للبند أو مقاول باطن.",
      en: "Gulf Orbit Green carries out landscaping for businesses, contractors and compounds in Riyadh and beyond: plant and tree supply, planting, green areas and irrigation installation, to the project drawings or the site's needs. We work as the landscape contractor or as a sub-contractor.",
    },
    includes: {
      ar: ["تنفيذ الأعمال الزراعية (السوفت سكيب) حسب المخطط", "توريد وزراعة الأشجار والشجيرات ونباتات الزينة", "المسطحات الخضراء والنجيل ومغطيات التربة", "تركيب شبكات الري بالتنقيط والرشاشات", "تجهيز التربة وخلطات الزراعة", "العمل كمقاول باطن لبند اللاندسكيب"],
      en: ["Softscape works to the drawings", "Supply and planting of trees, shrubs and ornamentals", "Green areas, turf and ground cover", "Drip and sprinkler irrigation installation", "Soil preparation and planting mixes", "Working as a sub-contractor for the landscape package"],
    },
    forWhom: {
      ar: ["مقاولو البناء الذين لديهم بند لاندسكيب", "المطورون والمجمعات السكنية والتجارية", "مقرات الشركات والمستودعات والمصانع", "الفنادق والمدارس والمرافق"],
      en: ["Building contractors with a landscape item", "Developers, residential and commercial compounds", "Company headquarters, warehouses and factories", "Hotels, schools and facilities"],
    },
    sendUs: {
      ar: ["مخططات اللاندسكيب والري أو صور الموقع ومساحته", "جدول الكميات إن وجد", "نطاق العمل: توريد فقط، أو توريد وزراعة، أو تنفيذ كامل", "موقع المشروع والجدول الزمني", "هل الموقع جاهز (تسوية، مصدر ماء، كهرباء للمضخة)"],
      en: ["Landscape and irrigation drawings, or site photos and area", "Bill of quantities if available", "Scope: supply only, supply and plant, or full execution", "Site location and programme", "Site readiness (levelling, water source, power for the pump)"],
    },
    sections: [
      {
        h: { ar: "من المخطط إلى التسليم", en: "From drawings to handover" },
        body: {
          ar: "نراجع المخططات وجدول الكميات، ونقترح بدائل متاحة للأصناف غير المتوفرة قبل التسعير، ثم ننفذ حسب ترتيب منطقي: تجهيز التربة، وتمديد الري الرئيسي، والزراعة، ثم المسطحات. كل منطقة تُسلَّم بصور توثق الأعداد والحالة.",
          en: "We review the drawings and BOQ and propose available alternatives for unavailable species before pricing, then execute in a logical order: soil preparation, main irrigation lines, planting, then green areas. Each area is handed over with photos documenting counts and condition.",
        },
      },
      {
        h: { ar: "مقاول باطن للاندسكيب", en: "Landscape sub-contractor" },
        body: {
          ar: "كثير من المقاولين الرئيسيين يسندون بند الزراعة والري لمقاول متخصص. نعمل تحت إشراف المقاول الرئيسي وبرنامجه، ونلتزم بمتطلبات السلامة في الموقع، ونرسل تقارير تقدم بالصور حسب الطلب.",
          en: "Many main contractors sublet the planting and irrigation item to a specialist. We work under the main contractor's supervision and programme, follow site safety requirements, and send photo progress reports on request.",
        },
      },
      {
        h: { ar: "ما الذي يحدد تكلفة بند اللاندسكيب", en: "What drives the cost of a landscape package" },
        body: {
          ar: "أكبر عوامل التكلفة: مقاسات الأشجار ونوعها، ونسبة المسطحات الخضراء، وطبيعة التربة وحاجتها للاستبدال أو التحسين، وطول خطوط الري ونوع التحكم، والجدول الزمني وعدد الدفعات. تقليل مقاس الأشجار درجة واحدة أو اختيار أصناف محلية قليلة الماء قد يغيّر التكلفة كثيراً دون تغيير الشكل العام، ونوضح هذه الخيارات في عرض السعر.",
          en: "The biggest cost drivers are tree sizes and species, the share of green area, the soil and whether it needs replacing or improving, the length of irrigation lines and type of control, and the programme and number of phases. Dropping tree sizes by one grade, or choosing native low-water species, can change the cost a lot without changing the overall look; we set out these options in the quotation.",
        },
      },
    ],
    faqs: [
      {
        q: { ar: "هل تنفذون تنسيق حدائق المنازل؟", en: "Do you do home gardens?" },
        a: { ar: "تركيزنا على الشركات والمقاولين والمشاريع. للفلل الكبيرة والمجمعات راسلنا بالتفاصيل.", en: "Our focus is businesses, contractors and projects. For large villas and compounds, message us with the details." },
      },
      {
        q: { ar: "هل تعملون كمقاول باطن؟", en: "Do you work as a sub-contractor?" },
        a: { ar: "نعم، نعمل مقاول باطن لبند اللاندسكيب والري تحت المقاول الرئيسي.", en: "Yes, we work as a sub-contractor for the landscape and irrigation item under the main contractor." },
      },
      {
        q: { ar: "هل تصممون الحدائق؟", en: "Do you design landscapes?" },
        a: { ar: "ننفذ حسب مخططات المشروع، ونقترح الأصناف والتوزيع للمواقع التي ليس لها مخطط. أرسل صور الموقع ومساحته.", en: "We execute to the project drawings and propose species and layout for sites without drawings. Send site photos and the area." },
      },
      {
        q: { ar: "هل تنفذون الأعمال الصلبة (الهارد سكيب)؟", en: "Do you do hardscape works?" },
        a: { ar: "خدماتنا الأساسية هي الأعمال الزراعية والري. وضّح نطاق العمل كاملاً في طلبك ونخبرك بما يمكن تنفيذه.", en: "Our core services are softscape and irrigation. State the full scope in your request and we will tell you what we can deliver." },
      },
      {
        q: { ar: "كيف يتم التسعير؟", en: "How is landscaping priced?" },
        a: { ar: "حسب جدول الكميات أو المساحة ونطاق العمل والأصناف ومقاساتها. نرسل عرض سعر مفصلاً بالبنود.", en: "By BOQ or area, scope, species and sizes. We send an itemised quotation." },
      },
      {
        q: { ar: "هل تعملون خارج الرياض؟", en: "Do you work outside Riyadh?" },
        a: { ar: "نعم، نخدم المشاريع داخل الرياض وخارجها حسب حجم المشروع وموقعه.", en: "Yes, we serve projects in Riyadh and beyond depending on project size and location." },
      },
    ],
    related: ["irrigation", "tree-planting", "plant-supply"],
    waMessage: { ar: "مرحباً، أطلب عرض سعر لأعمال تنسيق حدائق لمشروع.", en: "Hello, I'd like a quote for landscaping works on a project." },
  },
  {
    slug: "irrigation",
    icon: "droplets",
    image: "tall-shade-trees-drip",
    name: { ar: "تركيب شبكات الري", en: "Irrigation installation" },
    metaTitle: { ar: "تركيب شبكات ري للمشاريع بالرياض | ري بالتنقيط", en: "Irrigation Installation in Riyadh | Drip Irrigation" },
    metaDescription: {
      ar: "تركيب شبكات الري بالتنقيط والرشاشات للمشاريع والشركات في الرياض وخارجها: خطوط رئيسية وفرعية، نقاطات، صمامات ووحدات تحكم حسب المخطط. اطلب عرض سعر.",
      en: "Drip and sprinkler irrigation for projects in Riyadh and beyond: main and lateral lines, drippers, valves and controllers to the drawings. Get a quote.",
    },
    h1: { ar: "تركيب شبكات الري للمشاريع في الرياض", en: "Irrigation installation for projects in Riyadh" },
    answer: {
      ar: "تركّب جلف أوربت جرين شبكات الري بالتنقيط والرشاشات للمشاريع والشركات في الرياض وخارجها: الخطوط الرئيسية والفرعية، والنقاطات وحلقات الري حول الأشجار، والصمامات ووحدات التحكم، ثم الاختبار والتسليم. نركّب الشبكة مع الزراعة أو كبند مستقل.",
      en: "Gulf Orbit Green installs drip and sprinkler irrigation for projects and businesses in Riyadh and beyond: main and lateral lines, drippers and tree rings, valves and controllers, then testing and handover. We install the network with the planting or as a separate item.",
    },
    includes: {
      ar: ["ري بالتنقيط للأشجار والشجيرات والأحواض", "رشاشات للمسطحات الخضراء", "خطوط رئيسية وفرعية وصمامات", "وحدات تحكم ومؤقتات للري الآلي", "اختبار الضغط والتشغيل قبل التسليم", "ربط الأشجار الجديدة بالشبكة القائمة"],
      en: ["Drip irrigation for trees, shrubs and planters", "Sprinklers for green areas", "Main and lateral lines and valves", "Controllers and timers for automatic irrigation", "Pressure testing and commissioning before handover", "Connecting new trees to an existing network"],
    },
    forWhom: {
      ar: ["مقاولو اللاندسكيب والبناء", "المجمعات والمرافق التي تحتاج تحديث الري", "مشاريع التشجير وزراعة الشوارع عبر مقاوليها"],
      en: ["Landscape and building contractors", "Compounds and facilities upgrading their irrigation", "Afforestation and street-planting projects through their contractors"],
    },
    sendUs: {
      ar: ["مخطط الري أو مخطط الزراعة مع المساحات", "مصدر الماء: خزان، شبكة، أو بئر، وموقع المضخة", "عدد الأشجار ومساحة المسطحات", "هل المطلوب ري آلي بوحدات تحكم", "موقع المشروع والجدول الزمني"],
      en: ["Irrigation drawing, or planting plan with areas", "Water source: tank, mains or well, and pump location", "Number of trees and green-area size", "Whether automatic control with controllers is required", "Site location and programme"],
    },
    sections: [
      {
        h: { ar: "التنقيط أم الرشاشات", en: "Drip or sprinklers" },
        body: {
          ar: "الري بالتنقيط هو الخيار المعتاد للأشجار والشجيرات في الرياض لأنه يوصل الماء إلى منطقة الجذور ويقلل الفاقد بالتبخر. الرشاشات تُستخدم عادة للمسطحات الخضراء. كثير من المواقع تجمع الاثنين على محابس منفصلة بجداول ري مختلفة.",
          en: "Drip irrigation is the usual choice for trees and shrubs in Riyadh because it delivers water to the root zone and reduces evaporation loss. Sprinklers are normally used for green areas. Many sites combine both on separate valves with different schedules.",
        },
      },
      {
        h: { ar: "الشبكة قبل الأشجار", en: "Network before the trees" },
        body: {
          ar: "أفضل ترتيب في المشاريع أن تكون الخطوط الرئيسية جاهزة ومختبرة قبل وصول الأشجار، بحيث تُروى كل شجرة فور زراعتها. هذا الترتيب يقلل خسائر الأشجار، خاصة في الصيف، ويقلل الحاجة للري المؤقت بالصهاريج.",
          en: "The best order on a project is to have main lines installed and tested before the trees arrive, so every tree is watered as soon as it is planted. This reduces tree losses, especially in summer, and cuts the need for temporary watering by tanker.",
        },
      },
      {
        h: { ar: "ماذا تفحص عند تسليم شبكة الري", en: "What to check at irrigation handover" },
        body: {
          ar: "قبل استلام الشبكة اطلب تشغيل كل محبس على حدة، وتأكد من وصول الماء لكل شجرة وعدم وجود تسريب ظاهر في الوصلات، وأن الضغط مناسب في آخر الخط كما في أوله. واطلب جدول الري المبرمج في وحدة التحكم ومخططاً يوضح مسار الخطوط ومواقع المحابس لفريق الصيانة.",
          en: "Before accepting the network, ask for each valve to be run on its own, check that water reaches every tree with no visible leaks at the fittings, and that pressure at the end of a line is adequate as at its start. Ask for the schedule programmed in the controller and an as-built sketch showing line routes and valve locations for the maintenance team.",
        },
      },
    ],
    faqs: [
      {
        q: { ar: "هل تركبون الري بدون زراعة؟", en: "Do you install irrigation without planting?" },
        a: { ar: "نعم، يمكن تنفيذ شبكة الري كبند مستقل.", en: "Yes, the irrigation network can be a separate item." },
      },
      {
        q: { ar: "هل توفرون الري الآلي؟", en: "Do you provide automatic irrigation?" },
        a: { ar: "نعم، بوحدات تحكم ومؤقتات حسب حجم الموقع وعدد المحابس.", en: "Yes, with controllers and timers sized to the site and number of valves." },
      },
      {
        q: { ar: "هل تصلحون شبكة قائمة؟", en: "Do you repair existing networks?" },
        a: { ar: "أرسل صور الشبكة ووصف المشكلة وموقعها ونخبرك بما يمكن عمله.", en: "Send photos of the network, a description of the problem and the location, and we will tell you what can be done." },
      },
      {
        q: { ar: "ما المعلومات المطلوبة للتسعير؟", en: "What is needed for pricing?" },
        a: { ar: "مخطط الري أو الزراعة، ومصدر الماء، وعدد الأشجار، ومساحة المسطحات، والموقع.", en: "The irrigation or planting drawing, water source, tree count, green-area size and location." },
      },
      {
        q: { ar: "كم نقاطة تحتاج الشجرة؟", en: "How many drippers does a tree need?" },
        a: { ar: "يعتمد على حجم الشجرة واحتياجها من الماء ونوع التربة. يُحدد في المخطط أو نقترحه حسب الصنف.", en: "It depends on tree size, water need and soil type. It is set in the drawing or we propose it per species." },
      },
      {
        q: { ar: "هل تعملون خارج الرياض؟", en: "Do you work outside Riyadh?" },
        a: { ar: "نعم، حسب حجم المشروع وموقعه.", en: "Yes, depending on project size and location." },
      },
    ],
    related: ["tree-planting", "landscaping", "tree-supply"],
    waMessage: { ar: "مرحباً، أطلب عرض سعر لتركيب شبكة ري لمشروع.", en: "Hello, I'd like a quote for irrigation installation on a project." },
  },
];

import { EXTRA_SERVICES } from "./services-extra.ts";

export const SERVICES: Service[] = [...CORE_SERVICES, ...EXTRA_SERVICES];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
