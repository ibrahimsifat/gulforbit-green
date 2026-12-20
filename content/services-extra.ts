import type { Service } from "./services";

/**
 * Services added 2026-12-20: owner confirmed the company offers what
 * competitors offer (business-goals F15). Copy follows the same rules as
 * services.ts: no prices, no guarantees, no unevidenced claims.
 */
export const EXTRA_SERVICES: Service[] = [
  {
    slug: "grass",
    icon: "grass",
    image: "grass-under-rows",
    name: { ar: "توريد وزراعة النجيل", en: "Natural grass supply & laying" },
    metaTitle: { ar: "توريد وزراعة النجيل الطبيعي للمشاريع بالرياض", en: "Natural Grass Supply & Laying in Riyadh" },
    metaDescription: {
      ar: "توريد وزراعة النجيل الطبيعي للمسطحات الخضراء في المشاريع والمجمعات بالرياض وخارجها: تجهيز التربة، الفرش، الري الأول. اطلب عرض سعر عبر واتساب.",
      en: "Natural turf supplied and laid for project lawns in Riyadh and beyond: soil preparation, laying and first watering for contractors and compounds. Request a quote.",
    },
    h1: { ar: "توريد وزراعة النجيل الطبيعي للمشاريع", en: "Natural grass supply and laying for projects" },
    answer: {
      ar: "تورّد جلف أوربت جرين النجيل الطبيعي وتزرعه للمسطحات الخضراء في المشاريع والمجمعات والحدائق داخل الرياض وخارجها. نجهز التربة، ونفرش النجيل، ونربطه بالري، ونسلّم المساحة جاهزة. أرسل المساحة وموقع المشروع والموعد للحصول على عرض سعر.",
      en: "Gulf Orbit Green supplies and lays natural grass for project lawns, compounds and parks in Riyadh and beyond. We prepare the soil, lay the turf, connect irrigation and hand over a ready lawn. Send the area, site location and date for a quotation.",
    },
    includes: {
      ar: ["توريد النجيل حسب المساحة", "تسوية وتجهيز التربة قبل الفرش", "الفرش بحواف متلاصقة دون فراغات", "الري الأول وربط الرشاشات", "اقتراح نوع النجيل المناسب للشمس والظل", "توريد على دفعات للمساحات الكبيرة"],
      en: ["Grass supplied by area", "Levelling and soil preparation before laying", "Tight joints with no gaps", "First watering and sprinkler connection", "Advice on the right grass for sun or shade", "Phased supply for large areas"],
    },
    forWhom: {
      ar: ["مقاولو اللاندسكيب والبناء", "المجمعات السكنية والتجارية", "المدارس والملاعب والساحات", "الفنادق والمنتجعات"],
      en: ["Landscape and building contractors", "Residential and commercial compounds", "Schools, play areas and plazas", "Hotels and resorts"],
    },
    sendUs: {
      ar: ["مساحة المسطح بالمتر المربع أو المخطط", "هل المسطح في شمس كاملة أو ظل جزئي", "حالة التربة وهل تحتاج تسوية أو إضافة", "هل شبكة الرشاشات جاهزة", "موقع المشروع وموعد الفرش"],
      en: ["Lawn area in square metres, or the drawing", "Full sun or part shade", "Soil condition and whether it needs levelling or top-up", "Whether the sprinkler network is ready", "Site location and laying date"],
    },
    sections: [
      {
        h: { ar: "تجهيز التربة يحدد نجاح المسطح", en: "Soil preparation decides the lawn" },
        body: {
          ar: "أغلب مشاكل المسطحات تبدأ تحت النجيل: تربة غير مستوية تترك تجمعات ماء، أو تربة صلبة لا تسمح للجذور بالنزول. لذلك نبدأ بالتسوية وإضافة طبقة تربة زراعية عند الحاجة قبل الفرش، ونتأكد أن ميول الأرض تصرف الماء بعيداً عن المباني.",
          en: "Most lawn problems start under the grass: uneven soil leaves puddles, and compacted soil stops roots going down. So we level first and add a layer of planting soil where needed before laying, and make sure falls drain water away from buildings.",
        },
      },
      {
        h: { ar: "الشمس أو الظل", en: "Sun or shade" },
        body: {
          ar: "بعض أنواع النجيل تحتاج شمساً كاملة معظم اليوم، وتضعف تحت ظل الأشجار والمباني. وضّح لنا أجزاء المسطح المظللة لنقترح نوعاً مناسباً لكل منطقة، أو بديلاً كمغطيات التربة في المواقع شديدة الظل.",
          en: "Some grasses need full sun most of the day and thin out under trees and buildings. Tell us which parts of the lawn are shaded so we can suggest the right grass for each area, or a ground cover where shade is heavy.",
        },
      },
      {
        h: { ar: "الأسابيع الأولى بعد الفرش", en: "The first weeks after laying" },
        body: {
          ar: "يحتاج النجيل المفروش حديثاً رياً متكرراً حتى تتصل جذوره بالتربة، مع تجنب المشي عليه في هذه الفترة. في الصيف يكون الري في الصباح الباكر أو المساء أفضل لتقليل التبخر.",
          en: "Newly laid grass needs frequent watering until its roots knit into the soil, and should not be walked on during that period. In summer, watering early in the morning or in the evening reduces evaporation.",
        },
      },
      {
        h: { ar: "التوريد والفرش في نفس اليوم", en: "Delivered and laid the same day" },
        body: {
          ar: "النجيل المقطوع لا يحتمل البقاء طويلاً دون زراعة، خاصة في الحر. لذلك ننسق موعد الوصول مع جاهزية التربة والري، ونقسم المساحات الكبيرة إلى دفعات يُفرش كل منها في يوم وصوله، فيبقى النجيل أخضر وتتصل جذوره بالتربة أسرع.",
          en: "Cut turf cannot wait long before laying, especially in the heat. So we time each delivery to when the soil and irrigation are ready, and split large areas into batches that are each laid on the day they arrive, so the grass stays green and roots into the soil faster.",
        },
      },
    ],
    faqs: [
      { q: { ar: "هل توردون النجيل فقط دون فرش؟", en: "Can you supply grass without laying it?" }, a: { ar: "نعم، يمكن التوريد فقط أو التوريد مع التجهيز والفرش.", en: "Yes, supply only, or supply with preparation and laying." } },
      { q: { ar: "كيف تحسبون كمية النجيل؟", en: "How do you calculate the quantity?" }, a: { ar: "بالمتر المربع من المخطط أو من القياس، مع هامش بسيط للقص عند الحواف.", en: "By square metre from the drawing or a measurement, with a small allowance for trimming at the edges." } },
      { q: { ar: "هل تركبون الرشاشات أيضاً؟", en: "Do you install sprinklers too?" }, a: { ar: "نعم، يمكن تركيب شبكة الرشاشات ضمن نفس الطلب.", en: "Yes, the sprinkler network can be part of the same order." } },
      { q: { ar: "ما النجيل المناسب للظل؟", en: "Which grass suits shade?" }, a: { ar: "يختلف حسب درجة الظل؛ أرسل صور الموقع ونقترح النوع المناسب أو بديلاً من مغطيات التربة.", en: "It depends on how much shade; send site photos and we suggest a suitable grass or a ground-cover alternative." } },
      { q: { ar: "متى يمكن المشي على النجيل الجديد؟", en: "When can the new lawn be walked on?" }, a: { ar: "بعد أن تثبت الجذور في التربة، وعادة بعد بضعة أسابيع حسب الموسم والري.", en: "Once the roots have taken in the soil, usually after a few weeks depending on season and irrigation." } },
      { q: { ar: "هل تعملون خارج الرياض؟", en: "Do you work outside Riyadh?" }, a: { ar: "نعم، في الرياض والخرج وخارجهما حسب المساحة والموقع.", en: "Yes, in Riyadh, Al-Kharj and beyond, depending on area and location." } },
    ],
    related: ["irrigation", "landscaping", "soil-fertilizer"],
    waMessage: { ar: "مرحباً، أطلب عرض سعر لتوريد وزراعة نجيل لمشروع.", en: "Hello, I'd like a quote for grass supply and laying for a project." },
  },
  {
    slug: "maintenance",
    icon: "shears",
    image: "dense-canopy-trees",
    name: { ar: "صيانة الحدائق والمسطحات", en: "Landscape maintenance" },
    metaTitle: { ar: "صيانة حدائق ومسطحات للشركات والمجمعات بالرياض", en: "Landscape Maintenance for Businesses in Riyadh" },
    metaDescription: {
      ar: "صيانة دورية للحدائق والمسطحات والأشجار للشركات والمجمعات في الرياض وخارجها: ري، قص، تقليم، تسميد، استبدال النباتات التالفة وصيانة الري.",
      en: "Scheduled landscape maintenance for businesses and compounds in Riyadh and beyond: irrigation checks, mowing, pruning, feeding and replacing failed plants.",
    },
    h1: { ar: "صيانة الحدائق والمسطحات للشركات والمجمعات", en: "Landscape maintenance for businesses and compounds" },
    answer: {
      ar: "تقدم جلف أوربت جرين صيانة دورية للحدائق والمسطحات والأشجار في مواقع الشركات والمجمعات والمرافق بالرياض وخارجها: متابعة الري، وقص النجيل، وتقليم الأشجار والأسيجة، والتسميد، واستبدال النباتات التالفة. أرسل مساحة الموقع ومكوناته وعدد الزيارات المطلوبة.",
      en: "Gulf Orbit Green provides scheduled maintenance for gardens, lawns and trees at company sites, compounds and facilities in Riyadh and beyond: irrigation checks, mowing, pruning of trees and hedges, feeding and replacing failed plants. Send the site area, what it contains and how many visits you need.",
    },
    includes: {
      ar: ["فحص وضبط شبكة الري وجداولها", "قص النجيل وتهذيب الحواف", "تقليم الأشجار والأسيجة والشجيرات", "التسميد الدوري حسب الموسم", "إزالة الحشائش الضارة", "استبدال النباتات التالفة عند الحاجة"],
      en: ["Irrigation checks and schedule adjustment", "Mowing and edging", "Pruning of trees, hedges and shrubs", "Seasonal feeding", "Weed removal", "Replacing failed plants when needed"],
    },
    forWhom: {
      ar: ["إدارات المرافق", "المجمعات السكنية والتجارية", "مقرات الشركات والمستودعات", "المدارس والمرافق"],
      en: ["Facility management teams", "Residential and commercial compounds", "Company headquarters and warehouses", "Schools and facilities"],
    },
    sendUs: {
      ar: ["موقع المشروع ومساحة المناطق الخضراء", "مكونات الموقع: أشجار، نجيل، أسيجة، أحواض", "نوع شبكة الري ووحدة التحكم", "عدد الزيارات المطلوبة شهرياً", "مدة العقد المتوقعة"],
      en: ["Site location and green area", "What the site contains: trees, lawn, hedges, beds", "Irrigation type and controller", "Number of visits required per month", "Expected contract period"],
    },
    sections: [
      {
        h: { ar: "الري أولاً", en: "Irrigation first" },
        body: {
          ar: "معظم خسائر النباتات في الرياض سببها الري: نقاطة مسدودة، أو خط مكسور، أو جدول ري لم يتغير مع تغير الموسم. لذلك تبدأ كل زيارة صيانة بفحص الري، ونعدّل الجداول بين الصيف والشتاء.",
          en: "Most plant losses in Riyadh come from irrigation: a blocked dripper, a broken line, or a schedule that never changed with the season. So every maintenance visit starts with an irrigation check, and we adjust schedules between summer and winter.",
        },
      },
      {
        h: { ar: "التقليم في وقته", en: "Pruning at the right time" },
        body: {
          ar: "تقليم الأشجار والأسيجة في وقته يحافظ على شكلها ويقلل الأفرع الضعيفة، بينما التقليم الجائر في ذروة الحر يُجهد النبات. نخطط التقليم حسب الصنف والموسم، ونرفع المخلفات من الموقع.",
          en: "Pruning trees and hedges at the right time keeps their shape and reduces weak branches, while hard pruning at the peak of summer stresses plants. We plan pruning by species and season, and remove the cuttings from site.",
        },
      },
      {
        h: { ar: "تقرير بعد كل زيارة", en: "A report after each visit" },
        body: {
          ar: "يمكن إرسال ملخص مصور بعد كل زيارة يوضح ما تم والملاحظات، مثل النباتات التي تحتاج استبدالاً أو أجزاء الري التي تحتاج إصلاحاً، ليبقى مسؤول المرفق على اطلاع.",
          en: "We can send a short photo summary after each visit showing what was done and any issues, such as plants that need replacing or irrigation parts that need repair, so the facility manager stays informed.",
        },
      },
      {
        h: { ar: "العناية بالأشجار حديثة الزراعة", en: "Caring for newly planted trees" },
        body: {
          ar: "في السنة الأولى بعد الزراعة تحتاج الأشجار متابعة أدق: فحص الدعامات وفكها عندما تثبت الشجرة، والتأكد من وصول الماء لمنطقة الجذور مع اتساعها، وإزالة الأفرع المكسورة. هذه المرحلة تحدد أي الأشجار ستستمر في الموقع لسنوات.",
          en: "In the first year after planting, trees need closer attention: checking stakes and removing them once the tree stands on its own, making sure water reaches the widening root zone, and removing broken branches. This stage decides which trees will thrive on site for years.",
        },
      },
    ],
    faqs: [
      { q: { ar: "كم زيارة صيانة يحتاج الموقع؟", en: "How many visits does a site need?" }, a: { ar: "يعتمد على الحجم والمكونات والموسم؛ نقترح عدد الزيارات بعد معرفة الموقع.", en: "It depends on size, content and season; we propose a visit schedule once we know the site." } },
      { q: { ar: "هل تصونون حدائق لم تنفذوها؟", en: "Do you maintain gardens you didn't build?" }, a: { ar: "نعم، بعد زيارة أو صور توضح حالة الموقع والري.", en: "Yes, after a visit or photos showing the site and irrigation condition." } },
      { q: { ar: "هل تشمل الصيانة استبدال النباتات؟", en: "Does maintenance include replacing plants?" }, a: { ar: "يمكن توريد النباتات البديلة من مشتلنا عند الحاجة، ويُتفق على ذلك في العرض.", en: "Replacement plants can be supplied from our nursery when needed; this is agreed in the quotation." } },
      { q: { ar: "هل تصلحون شبكة الري؟", en: "Do you repair the irrigation network?" }, a: { ar: "نعم، الإصلاحات البسيطة ضمن الزيارة، والأعمال الأكبر تُسعّر منفصلة.", en: "Yes. Minor fixes during visits; larger works are priced separately." } },
      { q: { ar: "هل تقدمون عقود صيانة سنوية؟", en: "Do you offer annual contracts?" }, a: { ar: "أرسل تفاصيل الموقع والمدة المطلوبة ونرد بعرض يناسبها.", en: "Send the site details and the period you need and we reply with a matching proposal." } },
      { q: { ar: "هل تعملون خارج الرياض؟", en: "Do you work outside Riyadh?" }, a: { ar: "نعم، في الرياض والخرج وخارجهما حسب حجم الموقع.", en: "Yes, in Riyadh, Al-Kharj and beyond, depending on site size." } },
    ],
    related: ["irrigation", "grass", "tree-planting"],
    waMessage: { ar: "مرحباً، أطلب عرض سعر لصيانة حدائق موقع.", en: "Hello, I'd like a quote for landscape maintenance at our site." },
  },
  {
    slug: "tree-relocation",
    icon: "relocate",
    image: "grow-bags-pruned-trees",
    name: { ar: "نقل الأشجار وإعادة زراعتها", en: "Tree relocation & replanting" },
    metaTitle: { ar: "نقل الأشجار والنخيل وإعادة زراعتها بالرياض", en: "Tree & Palm Relocation in Riyadh" },
    metaDescription: {
      ar: "نقل الأشجار والنخيل من موقع لآخر وإعادة زراعتها للمشاريع في الرياض وخارجها: تقييم الشجرة، التقليم، الحفر بكتلة جذرية، النقل، الزراعة والري.",
      en: "Tree and palm relocation for projects in Riyadh and beyond: assessment, pruning, digging with a root ball, transport, replanting and watering.",
    },
    h1: { ar: "نقل الأشجار والنخيل وإعادة زراعتها", en: "Tree and palm relocation and replanting" },
    answer: {
      ar: "تنفذ جلف أوربت جرين نقل الأشجار والنخيل من موقع إلى آخر داخل المشروع أو إلى موقع جديد في الرياض وخارجها: نقيّم الشجرة، ونقلم التاج، ونحفر بكتلة جذرية مناسبة، وننقلها، ونعيد زراعتها ونرويها. أرسل صور الأشجار وعددها وأحجامها والمسافة بين الموقعين.",
      en: "Gulf Orbit Green relocates trees and palms within a project or to a new site in Riyadh and beyond: we assess each tree, prune the crown, dig with a suitable root ball, transport, replant and water. Send photos of the trees, their number and size, and the distance between sites.",
    },
    includes: {
      ar: ["تقييم الأشجار وملاءمتها للنقل", "تقليم التاج لتقليل الإجهاد", "الحفر بكتلة جذرية مناسبة لحجم الشجرة", "التحميل والنقل بالمعدات المناسبة", "تجهيز الجورة الجديدة والزراعة", "التدعيم والري بعد النقل"],
      en: ["Assessing which trees can be moved", "Crown pruning to reduce stress", "Digging with a root ball suited to tree size", "Loading and transport with suitable equipment", "Preparing the new pit and replanting", "Bracing and watering after the move"],
    },
    forWhom: {
      ar: ["مقاولو المشاريع التي تتعارض فيها الأشجار مع أعمال البناء", "المطورون الذين يحافظون على الأشجار القائمة", "الجهات التي تنقل أشجاراً بين مواقعها"],
      en: ["Contractors whose works clash with existing trees", "Developers keeping existing mature trees", "Organisations moving trees between their sites"],
    },
    sendUs: {
      ar: ["صور كل شجرة أو نخلة", "العدد والنوع والارتفاع التقريبي", "موقع الأشجار الحالي والموقع الجديد", "طريقة الوصول للمعدات في الموقعين", "الموعد المطلوب"],
      en: ["Photos of each tree or palm", "Number, species and approximate height", "Current and new locations", "Equipment access at both sites", "Required date"],
    },
    sections: [
      {
        h: { ar: "ليست كل شجرة قابلة للنقل", en: "Not every tree can be moved" },
        body: {
          ar: "نجاح النقل يعتمد على نوع الشجرة وعمرها وحالتها الصحية وطبيعة جذورها. بعض الأشجار الكبيرة أو الضعيفة تكون فرص نجاحها بعد النقل منخفضة، وفي هذه الحالة نوضح ذلك قبل البدء ونقترح البديل، مثل توريد شجرة جديدة بنفس الحجم.",
          en: "Success depends on species, age, health and root system. Some large or weak trees have a low chance of surviving a move; in that case we say so before starting and suggest an alternative, such as supplying a new tree of similar size.",
        },
      },
      {
        h: { ar: "الوقت المناسب للنقل", en: "When to move trees" },
        body: {
          ar: "الأشهر الأقل حرارة أنسب لنقل الأشجار لأن فقد الماء من الأوراق أقل. إذا كان النقل ضرورياً في الصيف بسبب برنامج المشروع، نزيد التقليم والري ونقصّر المدة بين الحفر والزراعة قدر الإمكان.",
          en: "Cooler months are better for moving trees because leaves lose less water. If the project programme forces a summer move, we increase pruning and watering and keep the time between digging and replanting as short as possible.",
        },
      },
      {
        h: { ar: "العناية بعد النقل", en: "Aftercare" },
        body: {
          ar: "الأسابيع الأولى بعد النقل هي الأهم: ري منتظم، ودعامات تمنع الميل، ومتابعة علامات الإجهاد مثل ذبول الأوراق. يمكن إضافة زيارات متابعة ضمن العرض.",
          en: "The first weeks after a move matter most: regular watering, bracing to stop leaning, and watching for stress signs such as wilting leaves. Follow-up visits can be added to the quotation.",
        },
      },
      {
        h: { ar: "سجل مصور لكل شجرة", en: "A photo record for every tree" },
        body: {
          ar: "قبل النقل نوثّق كل شجرة بصورة ورقم وموقعها الحالي والجديد، ثم نوثّقها بعد الزراعة. هذا السجل يساعد المقاول والاستشاري في متابعة الأعداد والحالة، ويسهّل التسليم في المشاريع التي تُنقل فيها أشجار كثيرة.",
          en: "Before a move we record each tree with a photo, a number, and its current and new position, then record it again after replanting. The record helps the contractor and consultant track counts and condition, and makes handover easier when many trees are moved.",
        },
      },
    ],
    faqs: [
      { q: { ar: "هل تنقلون النخيل؟", en: "Do you move palms?" }, a: { ar: "نعم، النخيل من أكثر ما يُنقل، مع مراعاة اشتراطات زراعة النخيل في بعض المواقع العامة.", en: "Yes, palms are among the most commonly moved, taking into account palm-planting rules on some public sites." } },
      { q: { ar: "كم تستغرق عملية النقل؟", en: "How long does a move take?" }, a: { ar: "تعتمد على العدد والحجم والمسافة؛ نحدد البرنامج بعد رؤية الصور والموقعين.", en: "It depends on number, size and distance; we set the programme after seeing photos of both sites." } },
      { q: { ar: "هل تضمنون نجاح الشجرة بعد النقل؟", en: "Will the tree survive the move?" }, a: { ar: "نقيّم فرص النجاح قبل النقل ونوضحها بصراحة، ونتبع الممارسات التي ترفعها، لكن النتيجة تعتمد على حالة الشجرة والعناية بعد النقل.", en: "We assess the chances honestly before moving and follow practices that improve them, but the outcome depends on the tree's condition and aftercare." } },
      { q: { ar: "هل يمكن نقل الشجرة داخل نفس الموقع؟", en: "Can a tree be moved within the same site?" }, a: { ar: "نعم، وهو الأكثر شيوعاً عند تعديل التصميم أو أعمال البناء.", en: "Yes, that is the most common case when a design changes or works need the space." } },
      { q: { ar: "ما المعدات المستخدمة؟", en: "What equipment is used?" }, a: { ar: "حسب حجم الشجرة: من الحفر اليدوي إلى الرافعات والشاحنات للأشجار والنخيل الكبيرة.", en: "It depends on size: from hand digging to cranes and trucks for large trees and palms." } },
      { q: { ar: "هل تعملون خارج الرياض؟", en: "Do you work outside Riyadh?" }, a: { ar: "نعم، في الرياض والخرج وخارجهما.", en: "Yes, in Riyadh, Al-Kharj and beyond." } },
    ],
    related: ["tree-planting", "palm-supply", "tree-supply"],
    waMessage: { ar: "مرحباً، أطلب عرض سعر لنقل أشجار وإعادة زراعتها.", en: "Hello, I'd like a quote for relocating and replanting trees." },
  },
  {
    slug: "soil-fertilizer",
    icon: "soil",
    image: "soil-and-grow-bags",
    name: { ar: "توريد التربة الزراعية والأسمدة", en: "Planting soil & fertiliser supply" },
    metaTitle: { ar: "توريد تربة زراعية وأسمدة للمشاريع في الرياض", en: "Planting Soil & Fertiliser Supply in Riyadh" },
    metaDescription: {
      ar: "توريد التربة الزراعية وخلطات الزراعة والأسمدة العضوية للمشاريع والمقاولين في الرياض وخارجها، بالكميات المطلوبة لمواقع الزراعة والمسطحات.",
      en: "Planting soil, planting mixes and organic fertiliser supplied to projects and contractors in Riyadh and beyond, in the quantities your planting needs.",
    },
    h1: { ar: "توريد التربة الزراعية والأسمدة للمشاريع", en: "Planting soil and fertiliser supply for projects" },
    answer: {
      ar: "تورّد جلف أوربت جرين التربة الزراعية وخلطات الزراعة والأسمدة العضوية للمشاريع والمقاولين في الرياض وخارجها، بالكميات التي تحتاجها جور الأشجار والأحواض والمسطحات. أرسل نوع المادة والكمية وموقع المشروع، أو مواصفة الخلطة إن كانت محددة.",
      en: "Gulf Orbit Green supplies planting soil, planting mixes and organic fertiliser to projects and contractors in Riyadh and beyond, in the quantities tree pits, beds and lawns need. Send the material, quantity and site location, or the mix specification if one is set.",
    },
    includes: {
      ar: ["تربة زراعية للأحواض والجور", "خلطات زراعة حسب المواصفة", "سماد عضوي متحلل", "تربة لتسوية المسطحات قبل النجيل", "التوريد على دفعات حسب تقدم العمل", "التوريد مع النباتات في نفس الطلب"],
      en: ["Planting soil for beds and tree pits", "Planting mixes to specification", "Composted organic fertiliser", "Top soil for levelling before turf", "Phased deliveries following site progress", "Delivered with plants in the same order"],
    },
    forWhom: {
      ar: ["مقاولو اللاندسكيب", "مقاولو البناء الذين لديهم بند زراعة", "إدارات المرافق التي تجدد الأحواض"],
      en: ["Landscape contractors", "Building contractors with a planting item", "Facility teams renewing planting beds"],
    },
    sendUs: {
      ar: ["نوع المادة: تربة، خلطة، سماد", "الكمية بالمتر المكعب أو عدد الأكياس", "مواصفة الخلطة إن كانت محددة في المخطط", "موقع المشروع وطريقة وصول الشاحنة", "الموعد وهل التوريد على دفعات"],
      en: ["Material: soil, mix or fertiliser", "Quantity in cubic metres or bags", "Mix specification if set in the drawing", "Site location and truck access", "Date, and whether delivery is phased"],
    },
    sections: [
      {
        h: { ar: "حساب الكمية", en: "Working out the quantity" },
        body: {
          ar: "تُحسب كمية التربة من حجم الجور ومساحة الأحواض وعمق الطبقة المطلوبة. أرسل عدد الجور ومقاسها، ومساحة الأحواض والعمق، ونساعدك في تقدير الكمية بالمتر المكعب مع هامش بسيط للهبوط.",
          en: "Soil quantity comes from pit size, bed area and the required depth. Send the number and size of pits and the bed area and depth, and we help estimate the cubic metres with a small allowance for settling.",
        },
      },
      {
        h: { ar: "التربة المحلية ليست دائماً كافية", en: "Site soil is not always enough" },
        body: {
          ar: "تربة كثير من مواقع البناء في الرياض فقيرة بالمادة العضوية أو مختلطة بمخلفات، ولا تحتفظ بالماء جيداً. استبدال جزء منها بخلطة زراعة أو تحسينها بالسماد العضوي يساعد الجذور على النمو ويقلل الري المطلوب. إذا لم تكن الخلطة محددة في المخطط، أخبرنا بما سيُزرع وظروف الموقع ونقترح خياراً مناسباً قبل التسعير.",
          en: "Soil on many building sites in Riyadh is low in organic matter or mixed with debris, and holds water poorly. Replacing part of it with a planting mix, or improving it with organic fertiliser, helps roots grow and reduces irrigation needs. If the drawings do not specify a mix, tell us what is being planted and the site conditions, and we suggest a suitable option before pricing.",
        },
      },
      {
        h: { ar: "التخزين في الموقع والتسميد", en: "Storage on site and feeding" },
        body: {
          ar: "يُفضّل أن تصل التربة قبل الزراعة بوقت قصير وأن تُغطى إذا بقيت في الموقع، حتى لا تتطاير أو تختلط بمخلفات البناء. أما السماد العضوي فيُخلط مع تربة الجورة عند الزراعة أو يُضاف على سطح الأحواض، ولا يوضع ملاصقاً لساق الشجرة.",
          en: "Soil is best delivered shortly before planting and covered if it stays on site, so it does not blow away or mix with construction debris. Organic fertiliser is mixed into the pit soil at planting or spread over beds, and is never piled against a tree stem.",
        },
      },
    ],
    faqs: [
      { q: { ar: "هل توردون التربة بكميات صغيرة؟", en: "Do you supply small quantities?" }, a: { ar: "تركيزنا على المشاريع؛ أرسل الكمية ونخبرك إن كانت مناسبة أو يمكن إضافتها لطلب نباتات.", en: "Our focus is projects; send the quantity and we tell you whether it fits, or add it to a plant order." } },
      { q: { ar: "هل توردون خلطة حسب مواصفة الاستشاري؟", en: "Can you supply a mix to the consultant's specification?" }, a: { ar: "أرسل المواصفة ونؤكد إمكانية تجهيزها أو نقترح أقرب بديل متاح.", en: "Send the specification and we confirm whether we can prepare it or propose the closest available option." } },
      { q: { ar: "كيف تُورّد التربة؟", en: "How is soil delivered?" }, a: { ar: "سائبة بالشاحنة أو في أكياس حسب الكمية وإمكانية الوصول للموقع.", en: "Loose by truck or in bags, depending on quantity and site access." } },
      { q: { ar: "هل السماد عضوي؟", en: "Is the fertiliser organic?" }, a: { ar: "نورّد سماداً عضوياً متحللاً، ويمكن توفير أنواع أخرى حسب المواصفة.", en: "We supply composted organic fertiliser, and other types can be provided to specification." } },
      { q: { ar: "هل يمكن التوريد مع النباتات؟", en: "Can it come with the plants?" }, a: { ar: "نعم، يمكن جمع التربة والسماد مع النباتات في طلب واحد.", en: "Yes, soil and fertiliser can be combined with plants in one order." } },
      { q: { ar: "هل تعملون خارج الرياض؟", en: "Do you deliver outside Riyadh?" }, a: { ar: "نعم، في الرياض والخرج وخارجهما حسب الكمية.", en: "Yes, in Riyadh, Al-Kharj and beyond, depending on quantity." } },
    ],
    related: ["plant-supply", "grass", "tree-planting"],
    waMessage: { ar: "مرحباً، أطلب عرض سعر لتوريد تربة زراعية وأسمدة.", en: "Hello, I'd like a quote for planting soil and fertiliser." },
  },
];
