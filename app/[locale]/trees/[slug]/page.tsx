import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/Cta";
import { FaqList, faqSchema } from "@/components/Faq";
import { IconArrow, IconCheck, IconRuler, IconSun, IconWater, IconWhatsApp, SERVICE_ICONS } from "@/components/icons";
import { Silhouette } from "@/components/icons/Silhouette";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { AddToList } from "@/components/request/AddToList";
import { SpeciesCard } from "@/components/SpeciesCard";
import { whatsAppHref } from "@/config/company";
import type { Faq } from "@/content/services";
import { serviceBySlug } from "@/content/services";
import { CATEGORY_LABEL, CATEGORY_SERVICE, LEVEL_LABEL, PACE_LABEL, SPECIES, speciesBySlug, type Category, type SpeciesEntry } from "@/content/species";
import { UI } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { createPageMetadata, getCanonicalUrl, isLocale, SEO_CONFIG } from "@/lib/seo";
import { orgRef } from "@/lib/seo/entity";
import { composeMessage } from "@/lib/whatsapp";

type Params = { params: Promise<{ locale: string; slug: string }> };
const REVIEWED = "2026-12-20";

export const dynamicParams = false;
export function generateStaticParams() {
  return SEO_CONFIG.locales.flatMap((locale) => SPECIES.map((s) => ({ locale, slug: s.slug })));
}

async function load(params: Params["params"]) {
  const { locale, slug } = await params;
  const sp = speciesBySlug(slug);
  if (!isLocale(locale) || !sp) notFound();
  return { locale: locale as Locale, sp };
}

/** Category-specific receiving checks: what to inspect when this kind of plant arrives. */
const CHECKS: Record<Category | "tree", { ar: string[]; en: string[] }> = {
  tree: {
    ar: ["الساق مستقيمة ومربوطة بدعامة دون جروح", "التاج متوازن والأوراق بلون طبيعي", "الكتلة الجذرية متماسكة داخل الحوض أو الكيس", "الارتفاع وحجم الوعاء مطابقان للطلب"],
    en: ["Straight, staked stem with no wounds", "Balanced canopy and normal leaf colour", "Firm root ball inside the pot or bag", "Height and container match the order"],
  },
  native: { ar: [], en: [] }, shade: { ar: [], en: [] }, flowering: { ar: [], en: [] }, fruit: { ar: [], en: [] },
  palm: {
    ar: ["الجذع سليم دون ثقوب أو إفرازات", "القلب (الجمارة) والسعف الأوسط حي", "السعف مربوط للنقل ويُفك بعد الزراعة", "ارتفاع الجذع مطابق للطلب"],
    en: ["Sound trunk with no holes or oozing", "Living crown and central fronds", "Fronds tied for transport, released after planting", "Trunk height matches the order"],
  },
  shrub: {
    ar: ["الشجيرة متفرعة من الأسفل لا ساق واحدة طويلة", "الأوراق كثيفة ولونها طبيعي", "الجذور غير ملتفة بشدة حول الحوض", "الارتفاع والعرض متقاربان بين الشتلات"],
    en: ["Branched from the base, not a single tall stem", "Dense foliage with normal colour", "Roots not tightly circling the pot", "Similar height and width across plants"],
  },
  groundcover: {
    ar: ["الصواني أو الأحواض ممتلئة بالنبات", "لا بقع جافة أو متعفنة", "العدد يكفي المساحة بالكثافة المتفق عليها", "التربة رطبة عند الوصول"],
    en: ["Trays or pots are full of plant", "No dry or rotting patches", "Count covers the area at the agreed density", "Soil is moist on arrival"],
  },
  grass: {
    ar: ["لون النجيل أخضر متجانس", "طبقة التربة متماسكة غير متفتتة", "المساحة الموردة مطابقة للطلب", "الزراعة في نفس يوم الوصول قدر الإمكان"],
    en: ["Even green colour", "Soil layer holds together", "Supplied area matches the order", "Laid on the day of arrival where possible"],
  },
};
const checksFor = (c: Category) => (CHECKS[c].ar.length ? CHECKS[c] : CHECKS.tree);

function faqsFor(sp: SpeciesEntry): Faq[] {
  const name = { ar: sp.ar, en: sp.en };
  const water = LEVEL_LABEL[sp.water];
  return [
    {
      q: { ar: `هل توردون ${name.ar} للمشاريع؟`, en: `Do you supply ${name.en} for projects?` },
      a: { ar: `نعم، نورّد ${name.ar} من مشتلنا في الرياض للمشاريع داخل الرياض والخرج وخارجهما. أرسل المقاس والكمية وموقع المشروع لنؤكد المتاح ونرسل صوراً حديثة.`, en: `Yes. We supply ${name.en} from our nursery in Riyadh to projects in Riyadh, Al-Kharj and beyond. Send size, quantity and site location and we confirm availability with recent photos.` },
    },
    {
      q: { ar: `كم يحتاج ${name.ar} من الماء؟`, en: `How much water does ${name.en} need?` },
      a: { ar: `احتياجه للماء ${water.ar} بعد التأسيس، مع ري أكثر انتظاماً في الأشهر الأولى بعد الزراعة وفي الصيف.`, en: `Its water need is ${water.en.toLowerCase()} once established, with more regular watering in the first months after planting and in summer.` },
    },
    {
      q: { ar: `ما الارتفاع الذي يصل إليه ${name.ar}؟`, en: `How tall does ${name.en} grow?` },
      a: { ar: `في التنسيق عادة من ${sp.height.split("–")[0]} إلى ${sp.height.split("–")[1]} م تقريباً، ويختلف حسب الصنف والموقع والري والتقليم.`, en: `In landscape use typically about ${sp.height} m, depending on variety, site, irrigation and pruning.` },
    },
    {
      q: { ar: "هل تنشرون أسعار الأصناف؟", en: "Do you publish prices?" },
      a: { ar: "لا، لأن السعر يتغير بالمقاس والكمية والموسم والموقع. نرسل عرض سعر لكل طلب.", en: "No, because price changes with size, quantity, season and location. We send a quotation for each request." },
    },
  ].map((f) => ({ q: f.q, a: f.a }));
}

export async function generateMetadata({ params }: Params) {
  const { locale, sp } = await load(params);
  const title = locale === "ar" ? `${sp.ar}: توريد للمشاريع في الرياض` : `${sp.en}: Supply for Projects in Riyadh`;
  const description =
    locale === "ar"
      ? `${sp.note.ar} نورّد ${sp.ar} للمشاريع من مشتلنا بالرياض مع صور قبل التحميل.`
      : `${sp.note.en} Supplied to projects from our Riyadh nursery, with photos before loading.`;
  return createPageMetadata({ locale, path: `trees/${sp.slug}`, title, description });
}

export default async function SpeciesPage({ params }: Params) {
  const { locale, sp } = await load(params);
  const name = locale === "ar" ? sp.ar : sp.en;
  const service = serviceBySlug(CATEGORY_SERVICE[sp.category]) ?? serviceBySlug("tree-supply")!;
  const SIcon = SERVICE_ICONS[service.icon];
  // The next four in the same category, wrapping around, so every species is
  // linked from its neighbours (not only the first four in each category).
  const peers = SPECIES.filter((x) => x.category === sp.category);
  const at = peers.findIndex((x) => x.slug === sp.slug);
  const similar = Array.from({ length: Math.min(4, peers.length - 1) }, (_, k) => peers[(at + k + 1) % peers.length]);
  const faqs = faqsFor(sp);
  const checks = checksFor(sp.category)[locale];
  const wa = whatsAppHref(composeMessage(locale, { lines: [{ name }] }));
  const T = {
    eyebrow: CATEGORY_LABEL[sp.category][locale],
    h1: locale === "ar" ? `${sp.ar}: توريد للمشاريع` : `${sp.en}: supply for projects`,
    facts: locale === "ar" ? "معلومات سريعة" : "Quick facts",
    botanical: locale === "ar" ? "الاسم العلمي" : "Botanical name",
    category: locale === "ar" ? "الفئة" : "Category",
    water: locale === "ar" ? "احتياج الماء" : "Water need",
    growth: locale === "ar" ? "سرعة النمو" : "Growth rate",
    height: locale === "ar" ? "الارتفاع النموذجي" : "Typical height",
    approx: locale === "ar" ? "قيم تقريبية في التنسيق، تختلف حسب الصنف والموقع." : "Approximate landscape values; they vary with variety and site.",
    uses: locale === "ar" ? "الاستخدامات المناسبة" : "Good uses",
    tip: locale === "ar" ? "نصيحة للموقع" : "Site tip",
    check: locale === "ar" ? "ماذا تفحص عند الاستلام" : "What to check on delivery",
    supply: locale === "ar" ? "كيف نورّده" : "How we supply it",
    supplyText:
      locale === "ar"
        ? `نورّد ${sp.ar} من مشتلنا في الرياض في أحواض أو أكياس زراعة حسب المقاس، ونرسل صوراً حديثة للنباتات المختارة قبل التحميل. المقاسات المتاحة تتغير حسب الموسم، لذلك نؤكدها مع كل طلب. يمكن إضافة الزراعة وربط الري ضمن نفس الطلب.`
        : `We supply ${sp.en} from our nursery in Riyadh in pots or grow bags depending on size, and send recent photos of the selected plants before loading. Available sizes change with the season, so we confirm them for each request. Planting and irrigation connection can be added to the same order.`,
    ask: locale === "ar" ? `اطلب عرض سعر لـ${sp.ar}` : `Request a quote for ${sp.en}`,
    similar: locale === "ar" ? "أصناف مشابهة" : "Similar species",
    reviewed: locale === "ar" ? "آخر مراجعة" : "Last reviewed",
  };

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: T.h1,
    url: getCanonicalUrl(locale, `trees/${sp.slug}`),
    inLanguage: locale,
    dateModified: REVIEWED,
    publisher: orgRef(locale),
    about: { "@type": "Thing", name: sp.botanical ?? sp.en, alternateName: [sp.ar, sp.en], ...(sp.wiki ? { sameAs: `https://en.wikipedia.org/wiki/${sp.wiki}` } : {}) },
    mainEntity: { "@type": "Service", name: T.ask, serviceType: service.name.en, provider: orgRef(locale), areaServed: { "@type": "Country", name: "SA" } },
  };

  const facts: [string, string, typeof IconWater | null][] = [
    ...(sp.botanical ? ([[T.botanical, sp.botanical, null]] as [string, string, null][]) : []),
    [T.category, CATEGORY_LABEL[sp.category][locale], null],
    [T.water, LEVEL_LABEL[sp.water][locale], IconWater],
    [T.growth, PACE_LABEL[sp.growth][locale], IconSun],
    [T.height, `${sp.height} ${locale === "ar" ? "م" : "m"}`, IconRuler],
  ];

  return (
    <>
      <JsonLd data={pageSchema} />
      <JsonLd data={faqSchema(faqs, locale)} />
      <PageHero locale={locale} crumbs={[{ name: UI.nav.trees[locale], path: "trees" }, { name, path: `trees/${sp.slug}` }]} eyebrow={T.eyebrow} title={T.h1} intro={sp.note[locale]}>
        <a href={wa} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp"><IconWhatsApp className="h-5 w-5" /> {T.ask}</a>
        <AddToList id={sp.slug} name={name} locale={locale} className="min-h-[48px] px-5" />
      </PageHero>

      <div className="container mt-14 grid items-start gap-12 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-14">
          <section aria-labelledby="facts">
            <h2 id="facts" className="text-display-lg font-bold">{T.facts}</h2>
            <dl className="mt-6 divide-y divide-forest-700/10 border-y border-forest-700/10">
              {facts.map(([k, v, Icon]) => (
                <div key={k} className="grid grid-cols-[1fr_1.2fr] items-center gap-4 py-4">
                  <dt className="flex items-center gap-2 text-sm font-semibold text-bark-500">{Icon && <Icon className="h-5 w-5 text-sap-500" />}{k}</dt>
                  <dd className={`font-display font-semibold ${k === T.botanical ? "italic" : ""}`} dir={k === T.botanical ? "ltr" : undefined}>
                    {k === T.height ? <><span dir="ltr" className="num">{sp.height.replace("–", " – ")}</span> {locale === "ar" ? "م" : "m"}</> : v}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-bark-500">{T.approx}</p>
          </section>

          <section aria-labelledby="uses">
            <h2 id="uses" className="text-2xl font-bold">{T.uses}</h2>
            <ul className="mt-5 flex flex-wrap gap-2.5">{sp.uses[locale].map((u) => <li key={u} className="tag">{u}</li>)}</ul>
          </section>

          <section className="relative overflow-hidden rounded-media bg-forest-900 p-7 text-white" aria-labelledby="tip">
            <div className="bg-veins-light absolute inset-0" aria-hidden />
            <h2 id="tip" className="relative text-xl font-bold text-leaf-300">{T.tip}</h2>
            <p className="relative mt-3 text-lg leading-relaxed">{sp.tip[locale]}</p>
          </section>

          <section aria-labelledby="supply">
            <h2 id="supply" className="text-2xl font-bold">{T.supply}</h2>
            <p className="mt-4 text-lg leading-loose text-bark-700">{T.supplyText}</p>
            <Link href={href(locale, `services/${service.slug}`)} className="mt-5 inline-flex items-center gap-3 rounded-media border border-forest-700/10 bg-white p-4 font-semibold hover:border-sap-500">
              <SIcon className="h-7 w-7 text-sap-500" /> {service.name[locale]} <IconArrow className="h-4 w-4" />
            </Link>
          </section>

          <section aria-labelledby="check">
            <h2 id="check" className="text-2xl font-bold">{T.check}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {checks.map((c) => (
                <li key={c} className="flex gap-3 rounded-media bg-white p-4 ring-1 ring-forest-700/10"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-shoot-200 text-sap-600"><IconCheck className="h-4 w-4" /></span>{c}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="faq">
            <h2 id="faq" className="text-2xl font-bold">{UI.faqTitle[locale]}</h2>
            <div className="mt-4"><FaqList faqs={faqs} locale={locale} /></div>
          </section>
          <p className="text-xs text-bark-500">{T.reviewed}: <time dateTime={REVIEWED} className="num">{REVIEWED}</time></p>
        </div>

        <aside className="lg:sticky lg:top-24">
          <div className="relative overflow-hidden rounded-media bg-shoot-100 p-6 text-center">
            <div className="bg-veins absolute inset-0" aria-hidden />
            <Silhouette form={sp.form} flower={sp.flower} className="relative mx-auto h-48 w-40 text-sap-600" />
            <p className="relative mt-2 font-display text-xl font-bold">{name}</p>
            {sp.botanical && <p className="relative text-sm italic text-bark-500" dir="ltr">{sp.botanical}</p>}
            <div className="relative mt-5 grid gap-2">
              <a href={wa} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp w-full"><IconWhatsApp className="h-5 w-5" /> {UI.whatsappCta[locale]}</a>
              <AddToList id={sp.slug} name={name} locale={locale} className="min-h-[48px] w-full justify-center" />
            </div>
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="container mt-24" aria-labelledby="sim">
          <h2 id="sim" className="text-display-lg font-bold">{T.similar}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {similar.map((s, i) => <SpeciesCard key={s.slug} sp={s} locale={locale} i={i} Hn="h3" />)}
          </ul>
        </section>
      )}
      <CtaBand locale={locale} message={composeMessage(locale, { lines: [{ name }] })} />
    </>
  );
}
