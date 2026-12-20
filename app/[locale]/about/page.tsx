import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { HOME, UI } from "@/content/site";
import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";
import { entityGraph } from "@/lib/seo/entity";

// CONFIRM Q1 (legal name, CR) and Q11 (Gulf Orbit relationship) before adding them here.
const T = {
  title: { ar: "من نحن | جلف أوربت جرين للتوريد الزراعي", en: "About Gulf Orbit Green" },
  desc: {
    ar: "جلف أوربت جرين شركة لتوريد الشتلات والأشجار والنخيل وتنسيق الحدائق وتركيب شبكات الري للشركات والمقاولين في الرياض وخارجها.",
    en: "Gulf Orbit Green supplies seedlings, trees and palms and carries out landscaping and irrigation installation for businesses and contractors in Riyadh and beyond.",
  },
  h1: { ar: "من نحن", en: "About Gulf Orbit Green" },
  body: {
    ar: [
      "جلف أوربت جرين شركة متخصصة في توريد الشتلات والأشجار والنخيل وتنسيق الحدائق للشركات. نخدم الشركات والمقاولين داخل الرياض وخارجها.",
      "نوفر ونزرع الشتلات والأشجار والنخيل بمختلف أنواعها، وننفّذ أعمال تنسيق الحدائق وتركيب شبكات الري حسب احتياجات المشروع. يمكن للعميل طلب التوريد فقط، أو التوريد مع الزراعة، أو تنفيذ بند اللاندسكيب كاملاً مع الري.",
      "نعمل وفق المواصفة: الصنف والمقاس والكمية وموعد التوريد، ونقترح بدائل متاحة قبل البدء عندما لا يتوفر صنف. لا ننشر أسعاراً ثابتة لأن السعر يتغير بالمقاس والكمية والموسم والموقع، ونرسل عرض سعر لكل طلب.",
    ],
    en: [
      "Gulf Orbit Green specialises in seedling, tree and palm supply and landscaping for businesses. We serve businesses and contractors in Riyadh and beyond.",
      "We supply and plant seedlings, trees and palms of many kinds, and carry out landscaping and irrigation installation to suit each project. Customers can order supply only, supply with planting, or the full landscape package with irrigation.",
      "We work to the specification: species, size, quantity and delivery date, and we propose available alternatives before work starts when a species is not available. We do not publish fixed prices, because price changes with size, quantity, season and location; every request gets its own quotation.",
    ],
  },
  contactTitle: { ar: "بيانات التواصل", en: "Contact details" },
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
      </div>
      <CtaBand locale={locale} />
    </>
  );
}
