import type { L } from "@/lib/i18n";

/**
 * Species catalogue. Owner confirmed the first nine by list (2026-12-20) and,
 * the same day, that the nursery carries the species competitors list; sizes
 * are still pending (business-goals F14/F15). Facts are general horticulture,
 * stated as typical landscape ranges; `note` and `tip` are written per species
 * so no two pages share their substance (Google scaled-content policy).
 */
export type Category = "native" | "shade" | "flowering" | "fruit" | "palm" | "shrub" | "groundcover" | "grass";
export type Form = "round" | "umbrella" | "oval" | "tiered" | "flowering" | "palm" | "shrub" | "ground";
export type Level = "low" | "medium" | "high";
export type Pace = "slow" | "medium" | "fast";

export type SpeciesEntry = {
  slug: string;
  ar: string;
  en: string;
  botanical?: string;
  /** English Wikipedia title for entity grounding (schema `about.sameAs`). */
  wiki?: string;
  category: Category;
  form: Form;
  flower?: string;
  water: Level;
  growth: Pace;
  /** Typical mature height in landscape use, metres. */
  height: string;
  uses: L<string[]>;
  note: L;
  tip: L;
};

const U = (ar: string[], en: string[]): L<string[]> => ({ ar, en });

export const SPECIES: SpeciesEntry[] = [
  // ---- Native and desert-adapted trees ----
  {
    slug: "sidr", ar: "سدر", en: "Sidr", botanical: "Ziziphus spina-christi", wiki: "Ziziphus_spina-christi", category: "native", form: "round", water: "low", growth: "medium", height: "5–10",
    uses: U(["حدائق عامة", "استراحات وفلل", "مشاريع تشجير"], ["Public parks", "Villas and rest houses", "Greening programmes"]),
    note: { ar: "السدر من أشهر الأشجار المحلية في المملكة؛ يتحمل الحرارة والجفاف ويعطي ظلاً كثيفاً، وأغصانه شوكية.", en: "Sidr is one of the best-known native trees in Saudi Arabia: heat- and drought-tolerant with dense shade, and thorny branches." },
    tip: { ar: "بسبب الأشواك، ازرعه بعيداً عن الممرات الضيقة وأماكن جلوس الأطفال.", en: "Because of its thorns, plant it away from narrow walkways and children's seating." },
  },
  {
    slug: "ghaf", ar: "غاف", en: "Ghaf", botanical: "Prosopis cineraria", wiki: "Prosopis_cineraria", category: "native", form: "umbrella", water: "low", growth: "slow", height: "3–8",
    uses: U(["تشجير صحراوي", "طرق وأطراف المدن", "حدائق قليلة الري"], ["Desert greening", "Roads and city edges", "Low-irrigation parks"]),
    note: { ar: "الغاف شجرة صحراوية بجذور عميقة جداً تمكّنها من العيش بماء قليل بعد أن تثبت.", en: "Ghaf is a desert tree with very deep roots that let it live on little water once established." },
    tip: { ar: "يحتاج رياً منتظماً في السنة الأولى فقط حتى تتعمق جذوره، ثم يقل الري تدريجياً.", en: "It needs regular irrigation only in the first year while roots go deep, then watering can be reduced gradually." },
  },
  {
    slug: "samr", ar: "سمر", en: "Samr (umbrella acacia)", botanical: "Vachellia tortilis", wiki: "Vachellia_tortilis", category: "native", form: "umbrella", water: "low", growth: "slow", height: "4–8",
    uses: U(["مشاريع تشجير", "حدائق برية", "جزر وسطية واسعة"], ["Greening programmes", "Wild-style parks", "Wide medians"]),
    note: { ar: "السمر أكاسيا محلية بتاج مسطح على شكل مظلة، وهو من الأشجار المميزة للمشهد الصحراوي في نجد.", en: "Samr is a native acacia with a flat, umbrella-shaped crown, typical of the Najd desert landscape." },
    tip: { ar: "مناسب للمشاريع التي تطلب مظهراً طبيعياً محلياً؛ وضّح في الطلب إن كان المطلوب ساقاً واحدة أو متعددة.", en: "Suits projects that want a natural native look; state whether you need single- or multi-stem trees." },
  },
  {
    slug: "talh-malhi", ar: "طلح ملحي", en: "Talh Malhi (salt-tolerant Acacia)", category: "native", form: "umbrella", water: "low", growth: "medium", height: "4–7",
    uses: U(["مواقع ذات تربة أو مياه مالحة", "أسوار وحواجز", "طرق"], ["Sites with saline soil or water", "Boundaries and screens", "Roads"]),
    note: { ar: "الطلح الملحي من أصناف الأكاسيا التي تتحمل الملوحة، ويُطلب للمواقع التي تكون فيها التربة أو مياه الري مالحة.", en: "Talh Malhi is a salt-tolerant acacia type, requested for sites where soil or irrigation water is saline." },
    tip: { ar: "أرسل نتيجة تحليل المياه أو التربة إن وجدت، لنؤكد ملاءمته للموقع.", en: "Send a water or soil analysis if you have one, so we can confirm it suits the site." },
  },
  {
    slug: "acacia", ar: "أكاسيا", en: "Acacia", botanical: "Acacia", wiki: "Acacia", category: "native", form: "umbrella", water: "low", growth: "fast", height: "4–8",
    uses: U(["طرق", "حدائق صحراوية", "أسوار"], ["Roads", "Desert-style gardens", "Boundaries"]),
    note: { ar: "الأكاسيا مجموعة واسعة من الأشجار المتحملة للحرارة وقلة الماء، وكثير منها سريع النمو.", en: "Acacia is a large group of heat- and drought-tolerant trees, many of them fast-growing." },
    tip: { ar: "تختلف الأصناف في الأشواك والحجم؛ اذكر الصنف أو الاسم العلمي إن كان محدداً في المخطط.", en: "Species differ in thorns and size; give the species or botanical name if the drawing specifies it." },
  },
  {
    slug: "athel", ar: "أثل", en: "Athel (tamarisk)", botanical: "Tamarix aphylla", wiki: "Tamarix_aphylla", category: "native", form: "oval", water: "low", growth: "fast", height: "6–12",
    uses: U(["مصدات رياح", "حواجز رملية", "مواقع مالحة"], ["Windbreaks", "Sand barriers", "Saline sites"]),
    note: { ar: "الأثل شجرة سريعة النمو تتحمل الملوحة والرياح والحرارة، وتُستخدم تقليدياً في المملكة كمصد للرياح والرمال.", en: "Athel grows fast and tolerates salt and wind; it is traditionally planted as a wind and sand break." },
    tip: { ar: "يُزرع في صفوف متقاربة عند استخدامه كمصد رياح؛ وضّح طول الصف والمسافة بين الأشجار.", en: "Plant in close rows when used as a windbreak; state the row length and spacing." },
  },
  {
    slug: "prosopis", ar: "بروسوبس", en: "Prosopis", botanical: "Prosopis", wiki: "Prosopis", category: "native", form: "umbrella", water: "low", growth: "fast", height: "5–10",
    uses: U(["ظل سريع في المواقع الجافة", "مواقف", "طرق"], ["Fast shade on dry sites", "Car parks", "Roads"]),
    note: { ar: "البروسوبس شجرة ظل سريعة النمو تتحمل الجفاف والحرارة الشديدة، ولبعض أصنافها أشواك.", en: "Prosopis is a fast shade tree that tolerates drought and extreme heat; some types are thorny." },
    tip: { ar: "بعض أصنافه قد تنتشر بالبذور؛ تأكد من قائمة الأصناف المسموحة في مواصفة المشروع.", en: "Some types can spread by seed; check the project specification's list of permitted species." },
  },

  // ---- Shade trees ----
  {
    slug: "neem", ar: "نيم", en: "Neem", botanical: "Azadirachta indica", wiki: "Azadirachta_indica", category: "shade", form: "round", water: "low", growth: "fast", height: "8–12",
    uses: U(["شوارع", "مواقف", "ساحات ومدارس"], ["Streets", "Car parks", "Plazas and schools"]),
    note: { ar: "النيم شجرة ظل دائمة الخضرة تقريباً وسريعة النمو، وتتحمل حرارة الرياض بشكل جيد.", en: "Neem is a fast, near-evergreen shade tree that handles Riyadh's heat well." },
    tip: { ar: "اختيار شائع لأشجار المواقف؛ اطلب ساقاً نظيفة بارتفاع يسمح بمرور السيارات تحت التاج.", en: "A common car-park tree; ask for a clear stem tall enough for vehicles to pass under the canopy." },
  },
  {
    slug: "ash", ar: "لسان العصفور", en: "Ash tree", botanical: "Fraxinus", wiki: "Fraxinus", category: "shade", form: "oval", water: "medium", growth: "fast", height: "8–12",
    uses: U(["شوارع", "حدائق", "مداخل"], ["Streets", "Parks", "Entrances"]),
    note: { ar: "لسان العصفور شجرة ظل بتاج بيضاوي منتظم، وتُستخدم كثيراً في تشجير الشوارع والحدائق.", en: "Ash is a shade tree with a neat oval crown, widely used on streets and in parks." },
    tip: { ar: "شكلها المنتظم يناسب الصفوف المتماثلة؛ اطلب أشجاراً من نفس الدفعة ليتطابق الحجم.", en: "Its regular shape suits matched rows; ask for trees from one batch so sizes match." },
  },
  {
    slug: "indian-almond", ar: "لوز هندي", en: "Indian almond", botanical: "Terminalia catappa", wiki: "Terminalia_catappa", category: "shade", form: "tiered", water: "medium", growth: "fast", height: "8–12",
    uses: U(["حدائق", "مجمعات", "ساحات"], ["Parks", "Compounds", "Plazas"]),
    note: { ar: "اللوز الهندي شجرة بأوراق كبيرة وأفرع أفقية متدرجة تعطي ظلاً عريضاً.", en: "Indian almond has large leaves and horizontal, tiered branches that cast wide shade." },
    tip: { ar: "أوراقه الكبيرة تتساقط موسمياً؛ ضع ذلك في الحسبان قرب المسابح والمداخل.", en: "Its large leaves drop seasonally; keep that in mind near pools and entrances." },
  },
  {
    slug: "lebbek", ar: "لبخ (لبق)", en: "Lebbek tree", botanical: "Albizia lebbeck", wiki: "Albizia_lebbeck", category: "shade", form: "umbrella", water: "low", growth: "fast", height: "8–15",
    uses: U(["شوارع واسعة", "حدائق عامة", "مواقف كبيرة"], ["Wide streets", "Public parks", "Large car parks"]),
    note: { ar: "اللبخ شجرة ظل كبيرة وسريعة النمو بتاج عريض، وتُنتج قروناً جافة.", en: "Lebbek is a large, fast shade tree with a broad crown that produces dry seed pods." },
    tip: { ar: "تحتاج مساحة واسعة؛ لا تُزرع قرب المباني أو تحت خطوط الكهرباء.", en: "It needs space; avoid planting close to buildings or under power lines." },
  },
  {
    slug: "ficus-nitida", ar: "فيكس نتدا", en: "Ficus nitida", botanical: "Ficus microcarpa", wiki: "Ficus_microcarpa", category: "shade", form: "round", water: "medium", growth: "medium", height: "4–10",
    uses: U(["أسوار وحواجز مقصوصة", "أشجار كروية للمداخل", "شوارع"], ["Clipped screens", "Ball-shaped entrance trees", "Streets"]),
    note: { ar: "الفيكس نتدا دائم الخضرة بأوراق لامعة كثيفة، ويتحمل القص لعمل أسوار أو أشكال كروية.", en: "Ficus nitida is evergreen with dense glossy leaves and takes clipping into hedges or ball shapes." },
    tip: { ar: "جذوره قوية؛ اتركه على مسافة آمنة من الأساسات والتمديدات الأرضية.", en: "Its roots are strong; keep a safe distance from foundations and underground services." },
  },
  {
    slug: "conocarpus", ar: "كونوكاربس", en: "Conocarpus", botanical: "Conocarpus erectus", wiki: "Conocarpus_erectus", category: "shade", form: "oval", water: "medium", growth: "fast", height: "6–10",
    uses: U(["حواجز بصرية بعيدة عن المباني", "أطراف المواقع"], ["Screens away from buildings", "Site boundaries"]),
    note: { ar: "الكونوكاربس سريع النمو ويتحمل الحرارة، لكن جذوره عدوانية وقد تضر التمديدات والأساسات.", en: "Conocarpus grows fast and handles heat, but its aggressive roots can damage services and foundations." },
    tip: { ar: "بعض الجهات تقيّد زراعته في مواقع معينة؛ تأكد من اشتراطات الأمانة ومواصفة المشروع قبل الطلب.", en: "Some authorities restrict it on certain sites; check municipal requirements and the project specification before ordering." },
  },
  {
    slug: "olive", ar: "زيتون", en: "Olive", botanical: "Olea europaea", wiki: "Olive", category: "shade", form: "round", water: "low", growth: "slow", height: "4–8",
    uses: U(["مداخل وواجهات", "جلسات", "أحواض بارزة"], ["Entrances and frontages", "Seating areas", "Feature planters"]),
    note: { ar: "الزيتون شجرة بطيئة النمو بأوراق فضية، تتحمل الحرارة وتعطي مظهراً راقياً للمداخل.", en: "Olive is a slow-growing tree with silvery leaves that tolerates heat and gives entrances a premium look." },
    tip: { ar: "الأشجار الكبيرة المعمّرة تُطلب بالقطر لا بالارتفاع فقط؛ وضّح قطر الجذع المطلوب.", en: "Large mature olives are specified by trunk girth, not just height; state the girth you need." },
  },

  // ---- Flowering trees ----
  {
    slug: "tecoma", ar: "تيكوما", en: "Tecoma", botanical: "Tecoma stans", wiki: "Tecoma_stans", category: "flowering", form: "flowering", flower: "#E9B949", water: "low", growth: "fast", height: "3–6",
    uses: U(["مداخل", "جزر وسطية", "أحواض"], ["Entrances", "Medians", "Planters"]),
    note: { ar: "التيكوما شجيرة كبيرة أو شجرة صغيرة بأزهار صفراء جرسية تظهر معظم أشهر السنة الدافئة.", en: "Tecoma is a large shrub or small tree with yellow bell flowers through most of the warm months." },
    tip: { ar: "التقليم الخفيف بعد موجة التزهير يحافظ على شكلها ويشجع أزهاراً جديدة.", en: "Light pruning after a flush of flowers keeps the shape and encourages new blooms." },
  },
  {
    slug: "jacaranda", ar: "جاكرندا", en: "Jacaranda", botanical: "Jacaranda mimosifolia", wiki: "Jacaranda_mimosifolia", category: "flowering", form: "flowering", flower: "#9B7BD0", water: "medium", growth: "medium", height: "8–12",
    uses: U(["شوارع رئيسية", "حدائق", "مداخل"], ["Main streets", "Parks", "Entrances"]),
    note: { ar: "الجاكرندا شجرة بأوراق ريشية ناعمة وأزهار بنفسجية لافتة تغطي التاج في الربيع، وتُزرع للشوارع والمداخل.", en: "Jacaranda has soft feathery leaves and striking lilac-purple flowers that cover the crown in spring; it is planted on avenues and entrances." },
    tip: { ar: "الأزهار المتساقطة تغطي الأرض؛ اختر مواقعها بعيداً عن مداخل السيارات اللامعة إن لزم.", en: "Fallen flowers carpet the ground; place it away from polished entrances or parking bays if that matters." },
  },
  {
    slug: "poinciana", ar: "بونسيانا", en: "Royal poinciana", botanical: "Delonix regia", wiki: "Delonix_regia", category: "flowering", form: "flowering", flower: "#E0533D", water: "medium", growth: "fast", height: "6–12",
    uses: U(["حدائق كبيرة", "مواقف واسعة", "ساحات"], ["Large parks", "Wide car parks", "Plazas"]),
    note: { ar: "البونسيانا الملكية شجرة بتاج مظلي عريض وأزهار حمراء برتقالية في الصيف.", en: "Royal poinciana has a broad umbrella crown and red-orange flowers in summer." },
    tip: { ar: "تتساقط أوراقها جزئياً في الشتاء البارد؛ هذا طبيعي ولا يعني ضعف الشجرة.", en: "It can drop leaves in a cold winter; that is normal and not a sign of weakness." },
  },

  // ---- Fruit trees ----
  {
    slug: "lemon", ar: "ليمون", en: "Lemon", botanical: "Citrus limon", wiki: "Lemon", category: "fruit", form: "round", water: "medium", growth: "medium", height: "2–4",
    uses: U(["مجمعات سكنية", "حدائق الفلل", "أحواض"], ["Residential compounds", "Villa gardens", "Planters"]),
    note: { ar: "الليمون من أكثر أشجار الحمضيات طلباً في الحدائق، ويحتاج رياً منتظماً وتربة جيدة التصريف.", en: "Lemon is one of the most requested citrus trees for gardens; it needs regular watering and well-drained soil." },
    tip: { ar: "الحمضيات لا تحب تجمع الماء حول الساق؛ اجعل نقاطات الري على محيط الجذور لا على الساق.", en: "Citrus dislike water pooling at the stem; place drippers around the root zone, not against the trunk." },
  },
  {
    slug: "orange", ar: "برتقال", en: "Orange", botanical: "Citrus sinensis", wiki: "Orange_(fruit)", category: "fruit", form: "round", water: "medium", growth: "medium", height: "3–5",
    uses: U(["مجمعات سكنية", "حدائق الفلل", "مداخل"], ["Residential compounds", "Villa gardens", "Entrances"]),
    note: { ar: "البرتقال شجرة حمضيات بثمار تزيينية، وتحتاج شمساً كاملة ورياً منتظماً.", en: "Orange is a citrus tree with decorative fruit that needs full sun and regular irrigation." },
    tip: { ar: "الأشجار المثمرة وقت التوريد تحتاج عناية أكبر في النقل؛ اطلب تثبيتاً جيداً للأغصان.", en: "Trees in fruit at delivery need more care in transport; ask for branches to be well secured." },
  },

  // ---- Palms ----
  {
    slug: "washingtonia", ar: "نخيل واشنطونيا", en: "Washingtonia palm", botanical: "Washingtonia robusta", wiki: "Washingtonia_robusta", category: "palm", form: "palm", water: "low", growth: "fast", height: "10–20",
    uses: U(["أسوار ومداخل", "ممرات طويلة", "منتجعات"], ["Boundaries and entrances", "Long avenues", "Resorts"]),
    note: { ar: "الواشنطونيا نخلة مروحية طويلة وسريعة النمو، وتُطلب كثيراً لأسوار الفلل والمداخل.", en: "Washingtonia is a tall, fast fan palm, often requested along villa boundaries and entrances." },
    tip: { ar: "تُطلب عادة بارتفاع الجذع؛ وضّح الارتفاع المطلوب وطريقة وصول الرافعة للموقع.", en: "It is usually ordered by trunk height; state the height and how a crane can reach the site." },
  },
  {
    slug: "date-palm", ar: "نخيل التمر", en: "Date palm", botanical: "Phoenix dactylifera", wiki: "Date_palm", category: "palm", form: "palm", water: "medium", growth: "slow", height: "10–20",
    uses: U(["مشاريع خاصة", "مزارع واستراحات", "مداخل"], ["Private projects", "Farms and rest houses", "Entrances"]),
    note: { ar: "نخيل التمر رمز المشهد السعودي، ويُطلب للمشاريع الخاصة والاستراحات والمداخل.", en: "The date palm is the emblem of the Saudi landscape, requested for private projects, rest houses and entrances." },
    tip: { ar: "توجد اشتراطات على زراعة النخيل في بعض المواقع العامة للحد من سوسة النخيل؛ تأكد من مواصفة المشروع.", en: "Some public sites restrict palm planting to limit the red palm weevil; check the project specification." },
  },

  // ---- Shrubs and hedges ----
  {
    slug: "bougainvillea", ar: "جهنمية", en: "Bougainvillea", botanical: "Bougainvillea", wiki: "Bougainvillea", category: "shrub", form: "shrub", flower: "#D9467E", water: "low", growth: "fast", height: "1–4",
    uses: U(["أسوار ومتسلقات", "مداخل", "أحواض"], ["Walls and climbers", "Entrances", "Planters"]),
    note: { ar: "الجهنمية متسلقة أو شجيرة بأزهار ملونة غزيرة، وتتحمل الحرارة والجفاف.", en: "Bougainvillea is a climber or shrub with abundant coloured bracts that tolerates heat and drought." },
    tip: { ar: "تزهر أكثر في الشمس الكاملة ومع ري معتدل؛ الري الزائد يقلل التزهير.", en: "It flowers best in full sun with moderate watering; overwatering reduces flowering." },
  },
  {
    slug: "dodonaea", ar: "دودونيا", en: "Dodonaea (hop bush)", botanical: "Dodonaea viscosa", wiki: "Dodonaea_viscosa", category: "shrub", form: "shrub", water: "low", growth: "fast", height: "2–4",
    uses: U(["أسوار نباتية", "حواجز", "مشاريع قليلة الري"], ["Hedges", "Screens", "Low-irrigation projects"]),
    note: { ar: "الدودونيا شجيرة سياج سريعة النمو تتحمل الجفاف والرياح والملوحة الخفيفة.", en: "Dodonaea is a fast hedge shrub that tolerates drought, wind and mild salinity." },
    tip: { ar: "للسياج الكثيف ازرعها متقاربة وقصّها مبكراً لتتفرع من الأسفل.", en: "For a dense hedge, plant close and clip early so it branches from the base." },
  },
  {
    slug: "duranta", ar: "دورانتا ليموني", en: "Golden duranta", botanical: "Duranta erecta", wiki: "Duranta_erecta", category: "shrub", form: "shrub", water: "medium", growth: "fast", height: "0.5–2",
    uses: U(["أسيجة منخفضة", "حدود الأحواض", "أشكال مقصوصة"], ["Low hedges", "Bed edging", "Clipped shapes"]),
    note: { ar: "الدورانتا الليموني شجيرة بأوراق صفراء مخضرة لامعة، وتُستخدم للحدود والأسيجة المنخفضة.", en: "Golden duranta has bright lime-yellow foliage, used for edging and low hedges." },
    tip: { ar: "لونها يكون أوضح في الشمس؛ في الظل يميل للأخضر.", en: "Its colour is strongest in sun; in shade it turns greener." },
  },
  {
    slug: "privet", ar: "ريفيت (ليغستروم)", en: "Privet", botanical: "Ligustrum", wiki: "Ligustrum", category: "shrub", form: "shrub", water: "medium", growth: "medium", height: "1–3",
    uses: U(["أسيجة مقصوصة", "حدود", "حواجز منخفضة"], ["Clipped hedges", "Borders", "Low screens"]),
    note: { ar: "الريفيت شجيرة دائمة الخضرة بأوراق صغيرة كثيفة، مناسبة للأسيجة المقصوصة المرتبة.", en: "Privet is an evergreen shrub with small dense leaves, ideal for neat clipped hedges." },
    tip: { ar: "اطلبها بارتفاع وعرض متقاربين ليكتمل السياج بسرعة بعد الزراعة.", en: "Order plants of similar height and width so the hedge closes quickly after planting." },
  },
  {
    slug: "arfaj", ar: "عرفج", en: "Arfaj", botanical: "Rhanterium epapposum", wiki: "Rhanterium_epapposum", category: "shrub", form: "shrub", flower: "#E9B949", water: "low", growth: "medium", height: "0.5–1",
    uses: U(["تنسيق صحراوي", "مشاريع تشجير محلية", "منحدرات"], ["Desert landscaping", "Native planting programmes", "Slopes"]),
    note: { ar: "العرفج شجيرة صحراوية محلية منخفضة بأزهار صفراء صغيرة، وتحتاج ماءً قليلاً جداً.", en: "Arfaj is a low native desert shrub with small yellow flowers that needs very little water." },
    tip: { ar: "يناسب التصاميم التي تحاكي البيئة المحلية؛ يُزرع في مجموعات متباعدة لا كسياج.", en: "Suits designs that echo the local landscape; plant in loose groups, not as a hedge." },
  },

  // ---- Ground covers ----
  {
    slug: "sesuvium", ar: "سيسوفيوم", en: "Sesuvium", botanical: "Sesuvium portulacastrum", wiki: "Sesuvium_portulacastrum", category: "groundcover", form: "ground", water: "low", growth: "fast", height: "0.1–0.3",
    uses: U(["جزر وسطية", "مواقع مالحة", "بدائل للنجيل"], ["Medians", "Saline sites", "Lawn alternatives"]),
    note: { ar: "السيسوفيوم مغطي تربة عصاري يتحمل الملوحة والحرارة، ويُستخدم بديلاً قليل الري عن النجيل.", en: "Sesuvium is a succulent ground cover that tolerates salt and heat, used as a low-water alternative to lawn." },
    tip: { ar: "لا يتحمل الدوس المتكرر؛ استخدمه في الجزر والأحواض لا في ممرات المشاة.", en: "It does not take regular foot traffic; use it in medians and beds, not on walkways." },
  },
  {
    slug: "gazania", ar: "جازانيا", en: "Gazania", botanical: "Gazania", wiki: "Gazania", category: "groundcover", form: "ground", flower: "#F0A53A", water: "low", growth: "medium", height: "0.15–0.3",
    uses: U(["أحواض مزهرة", "حدود", "منحدرات"], ["Flower beds", "Borders", "Slopes"]),
    note: { ar: "الجازانيا مغطي تربة بأزهار ملونة تتفتح في الشمس، ويتحمل الحرارة.", en: "Gazania is a flowering ground cover whose blooms open in sun; it tolerates heat." },
    tip: { ar: "تُزرع بكثافة كافية لتغطية التربة خلال موسم واحد؛ اذكر المساحة لنحسب العدد.", en: "Plant densely enough to cover the soil in one season; give the area so we can calculate the count." },
  },
  {
    slug: "aptenia", ar: "أبتينيا", en: "Aptenia", botanical: "Aptenia cordifolia", wiki: "Aptenia_cordifolia", category: "groundcover", form: "ground", flower: "#D9467E", water: "low", growth: "fast", height: "0.05–0.2",
    uses: U(["منحدرات", "أحواض", "حواف المسطحات"], ["Slopes", "Planters", "Lawn edges"]),
    note: { ar: "الأبتينيا مغطي تربة عصاري سريع الانتشار بأوراق قلبية وأزهار صغيرة.", en: "Aptenia is a fast-spreading succulent ground cover with heart-shaped leaves and small flowers." },
    tip: { ar: "مناسب لتثبيت المنحدرات الخفيفة؛ يحتاج رياً قليلاً بعد التأسيس.", en: "Good for stabilising gentle slopes; needs little water once established." },
  },

  // ---- Grass ----
  {
    slug: "paspalum", ar: "نجيل باسبالم", en: "Paspalum grass", botanical: "Paspalum vaginatum", wiki: "Paspalum_vaginatum", category: "grass", form: "ground", water: "medium", growth: "fast", height: "0.03–0.05",
    uses: U(["مسطحات خضراء", "ملاعب وساحات", "حدائق المجمعات"], ["Lawns", "Play areas", "Compound gardens"]),
    note: { ar: "الباسبالم من أنواع النجيل التي تتحمل الملوحة والحرارة، ويُستخدم كثيراً في مسطحات الخليج.", en: "Paspalum is a turf grass that tolerates salinity and heat, widely used for lawns in the Gulf." },
    tip: { ar: "يحتاج شمساً كاملة؛ في المواقع المظللة معظم اليوم اطلب بديلاً مناسباً للظل.", en: "It needs full sun; for areas shaded most of the day, ask for a shade-suited alternative." },
  },
];

export const speciesBySlug = (slug: string) => SPECIES.find((s) => s.slug === slug);

export const CATEGORY_LABEL: Record<Category, L> = {
  native: { ar: "محلية وصحراوية", en: "Native & desert" },
  shade: { ar: "أشجار ظل", en: "Shade trees" },
  flowering: { ar: "مزهرة", en: "Flowering" },
  fruit: { ar: "مثمرة", en: "Fruit" },
  palm: { ar: "نخيل", en: "Palms" },
  shrub: { ar: "شجيرات وأسيجة", en: "Shrubs & hedges" },
  groundcover: { ar: "مغطيات تربة", en: "Ground covers" },
  grass: { ar: "نجيل", en: "Grass" },
};

export const LEVEL_LABEL: Record<Level, L> = { low: { ar: "قليل", en: "Low" }, medium: { ar: "متوسط", en: "Medium" }, high: { ar: "مرتفع", en: "High" } };
export const PACE_LABEL: Record<Pace, L> = { slow: { ar: "بطيء", en: "Slow" }, medium: { ar: "متوسط", en: "Medium" }, fast: { ar: "سريع", en: "Fast" } };

/** Which service page each category sends buyers to. */
export const CATEGORY_SERVICE: Record<Category, string> = {
  native: "tree-supply", shade: "tree-supply", flowering: "tree-supply", fruit: "tree-supply",
  palm: "palm-supply", shrub: "plant-supply", groundcover: "plant-supply", grass: "grass",
};
