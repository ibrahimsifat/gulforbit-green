import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { COMPANY } from "@/config/company";
import { HOME, UI } from "@/content/site";
import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";
import { entityGraph } from "@/lib/seo/entity";

const T = {
  title: { ar: "من نحن | جلف أوربت جرين للتوريد الزراعي", en: "About Gulf Orbit Green" },
  desc: {
    ar: "جلف أوربت جرين شركة لتوريد الشتلات والأشجار والنخيل وتنسيق الحدائق وتركيب شبكات الري للشركات والمقاولين في الرياض وخارجها.",
    en: "Gulf Orbit Green supplies seedlings, trees and palms and carries out landscaping and irrigation installation for businesses and contractors in Riyadh and beyond.",
  },
  h1: { ar: "من نحن", en: "About Gulf Orbit Green" },
  body: {
    ar: [
      "جلف أوربت جرين علامة تابعة لشركة جلف أوربت (سجل تجاري 7023622322)، متخصصة في توريد الشتلات والأشجار والنخيل وتنسيق الحدائق للشركات. نخدم الشركات والمقاولين داخل الرياض وخارجها، ونورّد من مشتلنا في الرياض.",
      "نوفر ونزرع الشتلات والأشجار والنخيل بمختلف أنواعها، وننفّذ أعمال تنسيق الحدائق وتركيب شبكات الري حسب احتياجات المشروع. يمكن للعميل طلب التوريد فقط، أو التوريد مع الزراعة، أو تنفيذ بند اللاندسكيب كاملاً مع الري.",
      "نعمل وفق المواصفة: الصنف والمقاس والكمية وموعد التوريد، ونقترح بدائل متاحة قبل البدء عندما لا يتوفر صنف. لا ننشر أسعاراً ثابتة لأن السعر يتغير بالمقاس والكمية والموسم والموقع، ونرسل عرض سعر لكل طلب.",
    ],
    en: [
      "Gulf Orbit Green is a brand of Gulf Orbit Company (Commercial Registration 7023622322) specialising in seedling, tree and palm supply and landscaping for businesses. We serve businesses and contractors in Riyadh and beyond, supplying from our nursery in Riyadh.",
      "We supply and plant seedlings, trees and palms of many kinds, and carry out landscaping and irrigation installation to suit each project. Customers can order supply only, supply with planting, or the full landscape package with irrigation.",
      "We work to the specification: species, size, quantity and delivery date, and we propose available alternatives before work starts when a species is not available. We do not publish fixed prices, because price changes with size, quantity, season and location; every request gets its own quotation.",
    ],
  },
  parentTitle: { ar: "جزء من جلف أوربت", en: "Part of Gulf Orbit" },
  parent: {
    ar: "شركة جلف أوربت تخدم المقاولين في المملكة بتوريد العمالة والسقالات. جلف أوربت جرين هي ذراعها للتوريد الزراعي وتنسيق الحدائق، بنفس السجل التجاري.",
    en: "Gulf Orbit Company serves contractors across Saudi Arabia with manpower and scaffolding supply. Gulf Orbit Green is its plant supply and landscaping brand, under the same Commercial Registration.",
  },
  parentLink: { ar: "زيارة موقع جلف أوربت", en: "Visit Gulf Orbit" },
};

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, path: "about", title: T.title[locale], description: T.desc[locale] });
}

export default async function AboutPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <JsonLd data={entityGraph(locale)} />
      <div className="container max-w-3xl py-10">
        <Breadcrumbs locale={locale} items={[{ name: UI.nav.about[locale], path: "about" }]} />
        <h1 className="mt-4 text-3xl font-bold text-leaf-900 md:text-4xl">{T.h1[locale]}</h1>
        <p className="mt-4 text-lg font-medium text-leaf-800">{HOME.answer[locale]}</p>
        <div className="prose-copy mt-6 space-y-4">
          {T.body[locale].map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
        </div>
        <section className="mt-10 rounded-2xl bg-white p-6 ring-1 ring-leaf-100">
          <h2 className="text-xl font-bold text-leaf-900">{T.parentTitle[locale]}</h2>
          <p className="mt-3 leading-relaxed text-gray-700">{T.parent[locale]}</p>
          <a href={locale === "ar" ? COMPANY.parent.url : `${COMPANY.parent.url}/en`} className="mt-4 inline-block font-semibold text-leaf-700 hover:underline">{T.parentLink[locale]}</a>
        </section>
      </div>
      <CtaBand locale={locale} />
    </>
  );
}
