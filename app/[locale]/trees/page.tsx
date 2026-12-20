import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/Cta";
import { Img } from "@/components/Img";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { whatsAppHref } from "@/config/company";
import { serviceBySlug } from "@/content/services";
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
  ask: { ar: "اسأل عن صنف محدد", en: "Ask about a specific species" },
  stockTitle: { ar: "أصناف متوفرة الآن في مشتلنا", en: "Species available now at our nursery" },
  stockIntro: {
    ar: "هذه الأصناف متوفرة حالياً في مشتلنا بالرياض. المقاسات والكميات تتغير، لذلك نؤكدها مع صور حديثة عند كل طلب. إن لم تجد الصنف المطلوب، اسألنا عنه.",
    en: "These species are currently available at our nursery in Riyadh. Sizes and quantities change, so we confirm them with recent photos for each request. If the species you need is not listed, ask us.",
  },
  colName: { ar: "الصنف", en: "Species" },
  colBotanical: { ar: "الاسم العلمي", en: "Botanical name" },
  colUse: { ar: "الاستخدام", en: "Use" },
  use: { shade: { ar: "ظل", en: "Shade" }, flowering: { ar: "مزهرة / زينة", en: "Flowering / ornamental" } },
  askSpecies: { ar: "اطلب عرض سعر", en: "Request a quote" },
  wa: { ar: "مرحباً، أريد التأكد من توفر أصناف ومقاسات أشجار.", en: "Hello, I'd like to check availability of tree species and sizes." },
};

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, path: "trees", title: T.title[locale], description: T.desc[locale] });
}

export default async function TreesPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <div className="container py-10">
      <Breadcrumbs locale={locale} items={[{ name: UI.nav.trees[locale], path: "trees" }]} />
      <h1 className="mt-4 text-3xl font-bold text-leaf-900 md:text-4xl">{T.h1[locale]}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-700">{T.intro[locale]}</p>
      <WhatsAppButton message={T.wa[locale]} label={T.ask[locale]} className="mt-6" />

      <section className="mt-10" aria-labelledby="stock-title">
        <h2 id="stock-title" className="text-2xl font-bold text-leaf-900">{T.stockTitle[locale]}</h2>
        <p className="mt-3 max-w-3xl text-gray-700">{T.stockIntro[locale]}</p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-leaf-100 bg-white">
          <table className="w-full text-start text-sm">
            <thead className="bg-leaf-50 text-leaf-900">
              <tr>
                <th scope="col" className="p-3 text-start">{T.colName[locale]}</th>
                <th scope="col" className="p-3 text-start">{T.colBotanical[locale]}</th>
                <th scope="col" className="p-3 text-start">{T.colUse[locale]}</th>
                <th scope="col" className="p-3"><span className="sr-only">{T.askSpecies[locale]}</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-leaf-100">
              {AVAILABLE_SPECIES.map((sp) => (
                <tr key={sp.ar}>
                  <td className="p-3 font-semibold text-leaf-900">{locale === "ar" ? sp.ar : sp.en}{locale === "en" && <span className="ms-2 font-normal text-gray-500" lang="ar">{sp.ar}</span>}</td>
                  <td className="p-3 italic text-gray-600" lang="la" dir="ltr">{sp.botanical ?? "—"}</td>
                  <td className="p-3 text-gray-700">{T.use[sp.use][locale]}</td>
                  <td className="p-3">
                    <a href={whatsAppHref(locale === "ar" ? `مرحباً، أطلب عرض سعر لأشجار ${sp.ar}: المقاس والكمية وموقع المشروع.` : `Hello, I'd like a quote for ${sp.en} trees: size, quantity and site location.`)} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="whitespace-nowrap font-semibold text-[#1f9d55] hover:underline">
                      {T.askSpecies[locale]}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TREE_CATEGORIES.map((c) => {
          const service = serviceBySlug(c.service)!;
          return (
            <section key={c.slug} id={c.slug} className="overflow-hidden rounded-2xl border border-leaf-100 bg-white">
              <Img name={c.image} alt={c.name[locale]} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] w-full" />
              <div className="p-5">
                <h2 className="text-lg font-bold text-leaf-900">{c.name[locale]}</h2>
                <p className="mt-2 text-sm text-gray-600">{c.p[locale]}</p>
                <Link href={href(locale, `services/${service.slug}`)} className="mt-3 inline-block text-sm font-semibold text-leaf-700 hover:underline">{service.name[locale]}</Link>
              </div>
            </section>
          );
        })}
      </div>
      <CtaBand locale={locale} message={T.wa[locale]} />
    </div>
  );
}
