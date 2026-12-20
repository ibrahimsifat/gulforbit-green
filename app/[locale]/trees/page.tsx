import Link from "next/link";
import { CtaBand } from "@/components/Cta";
import { IconArrow } from "@/components/icons";
import { Img } from "@/components/Img";
import { PageHero } from "@/components/PageHero";
import { SpeciesExplorer } from "@/components/SpeciesExplorer";
import { HOME_V1 as H } from "@/content/home";
import { serviceBySlug } from "@/content/services";
import { CATEGORY_LABEL } from "@/content/species";
import { JsonLd } from "@/components/JsonLd";
import { itemListSchema } from "@/lib/seo/itemlist";
import { AVAILABLE_SPECIES, TREE_CATEGORIES, UI } from "@/content/site";
import { href } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";

const T = {
  title: { ar: "أشجار ونخيل وشتلات للمشاريع | الأصناف المتاحة", en: "Trees, Palms & Plants for Projects | Categories" },
  desc: {
    ar: "فئات الأشجار والنباتات التي تورّدها جلف أوربت جرين للمشاريع: أشجار ظل، أشجار مزهرة، حمضيات، نخيل، شجيرات وشتلات. أرسل قائمتك لنؤكد المتاح والمقاسات.",
    en: "The tree and plant categories Gulf Orbit Green supplies to projects: shade trees, flowering trees, citrus, palms, shrubs and seedlings. Send your list to confirm stock and sizes.",
  },
  h1: { ar: "الأشجار والنخيل والنباتات التي نورّدها", en: "Trees, palms and plants we supply" },
  intro: {
    ar: "هذه فئات المخزون الرئيسية. التوفر والمقاسات تتغير حسب الموسم، لذلك نؤكد الأصناف والأحجام المتاحة عند كل طلب ونرسل صوراً حديثة لها. إذا كان لديك جدول نباتات من المخطط، أرسله كما هو ونطابقه مع المتاح أو نقترح بديلاً بنفس الاستخدام.",
    en: "These are the main stock categories. Availability and sizes change with the season, so we confirm the species and sizes available for each request and send recent photos. If you have a plant schedule from the drawings, send it as is and we match it to stock or suggest an alternative for the same use.",
  },
  stockTitle: { ar: "الأصناف التي نورّدها", en: "Species we supply" },
  stockIntro: {
    ar: "أشجار محلية وأشجار ظل ومزهرة ومثمرة، ونخيل وشجيرات ومغطيات تربة ونجيل. المقاسات والكميات تتغير، لذلك نؤكدها مع صور حديثة عند كل طلب. افتح أي صنف لترى مواصفاته، أو أضفه إلى قائمة الطلب وأرسل القائمة كرسالة واحدة.",
    en: "Native, shade, flowering and fruit trees, plus palms, shrubs, ground covers and grass. Sizes and quantities change, so we confirm them with recent photos for each request. Open any species for its details, or add it to your request list and send the list as one message.",
  },
  refTitle: { ar: "مرجع الأصناف", en: "Species reference" },
  colName: { ar: "الصنف", en: "Species" },
  colBotanical: { ar: "الاسم العلمي", en: "Botanical name" },
  colUse: { ar: "الاستخدام", en: "Use" },
  catTitle: { ar: "فئات المخزون", en: "Stock categories" },
};

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, path: "trees", title: T.title[locale], description: T.desc[locale] });
}

export default async function TreesPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <JsonLd data={itemListSchema(locale, T.h1[locale], AVAILABLE_SPECIES.map((sp) => ({ name: locale === "ar" ? sp.ar : sp.en, path: `trees/${sp.slug}` })))} />
      <PageHero locale={locale} crumbs={[{ name: UI.nav.trees[locale], path: "trees" }]} eyebrow={H.speciesEyebrow[locale]} title={T.h1[locale]} intro={T.intro[locale]} />

      <section className="container mt-14" aria-labelledby="stock">
        <h2 id="stock" className="text-display-lg font-bold">{T.stockTitle[locale]}</h2>
        <p className="mt-3 max-w-3xl text-bark-700">{T.stockIntro[locale]}</p>
        <div className="mt-8"><SpeciesExplorer locale={locale} /></div>
      </section>

      <section className="container mt-24" aria-labelledby="cats">
        <h2 id="cats" className="text-display-lg font-bold">{T.catTitle[locale]}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TREE_CATEGORIES.map((c, i) => {
            const service = serviceBySlug(c.service)!;
            return (
              <Link key={c.slug} id={c.slug} href={href(locale, `services/${service.slug}`)} className="group relative isolate block aspect-[4/3] overflow-hidden rounded-media" data-reveal style={{ ["--i" as string]: i % 3 }}>
                <Img name={c.image} alt="" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="absolute inset-0 -z-20 h-full w-full transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-900/95 via-forest-900/40 to-transparent" />
                <div className="flex h-full flex-col justify-end p-6 text-white">
                  <h3 className="text-xl font-bold">{c.name[locale]}</h3>
                  <p className="mt-1 text-sm text-leaf-100/90">{c.p[locale]}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-300">{service.name[locale]} <IconArrow className="h-4 w-4" /></span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Plain table: easy for buyers to scan and for search/AI engines to extract. */}
      <section className="container mt-24 max-w-4xl" aria-labelledby="ref">
        <h2 id="ref" className="text-2xl font-bold">{T.refTitle[locale]}</h2>
        <div className="mt-6 overflow-x-auto rounded-media border border-forest-700/10 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-shoot-100 text-forest-900">
              <tr>
                <th scope="col" className="p-3 text-start font-semibold">{T.colName[locale]}</th>
                <th scope="col" className="p-3 text-start font-semibold">{T.colBotanical[locale]}</th>
                <th scope="col" className="p-3 text-start font-semibold">{T.colUse[locale]}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest-700/10">
              {AVAILABLE_SPECIES.map((sp) => (
                <tr key={sp.slug}>
                  <td className="p-3 font-medium"><Link href={href(locale, `trees/${sp.slug}`)} className="link-grow text-forest-900">{locale === "ar" ? sp.ar : sp.en}</Link>{locale === "en" && <span className="ms-2 text-bark-500" lang="ar">{sp.ar}</span>}</td>
                  <td className="p-3 italic text-bark-500" dir="ltr" lang="la">{sp.botanical ?? "—"}</td>
                  <td className="p-3 text-bark-700">{CATEGORY_LABEL[sp.category][locale]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
