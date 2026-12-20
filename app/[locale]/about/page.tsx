import { IconArrow } from "@/components/icons";
import { Img } from "@/components/Img";
import { LogoMark } from "@/components/Logo";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/Cta";
import { ProfileDownload } from "@/components/ProfileDownload";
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

const V = {
  eyebrow: { ar: "من نحن", en: "Who we are" },
  howTitle: { ar: "كيف نعمل", en: "How we work" },
  how: [
    { t: { ar: "نعمل وفق المواصفة", en: "We work to the specification" }, s: { ar: "الصنف والمقاس والكمية والموعد، كما في جدولك.", en: "Species, size, quantity and date, as in your schedule." } },
    { t: { ar: "صور قبل التحميل", en: "Photos before loading" }, s: { ar: "ترى الأشجار المختارة قبل وصولها إلى موقعك.", en: "You see the selected trees before they reach your site." } },
    { t: { ar: "عرض سعر لكل طلب", en: "A quotation for every request" }, s: { ar: "لا قوائم أسعار ثابتة، لأن السعر يتغير بالمقاس والكمية والموسم والموقع.", en: "No fixed price list; price changes with size, quantity, season and location." } },
  ],
};

export default async function AboutPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <JsonLd data={entityGraph(locale)} />
      <PageHero locale={locale} crumbs={[{ name: UI.nav.about[locale], path: "about" }]} eyebrow={V.eyebrow[locale]} title={T.h1[locale]} intro={HOME.answer[locale]} image="tall-shade-trees-drip" />
      <section className="container mt-16 grid gap-12 lg:grid-cols-[1fr_380px]">
        <div className="space-y-5 text-lg leading-loose text-bark-700">
          {T.body[locale].map((p) => <p key={p.slice(0, 20)} data-reveal>{p}</p>)}
        </div>
        <div className="overflow-hidden rounded-media" data-reveal>
          <Img name="trees-in-grow-bags" alt="" sizes="380px" className="aspect-[4/5] w-full" />
        </div>
      </section>

      <section className="container mt-20" aria-labelledby="how">
        <h2 id="how" className="text-display-lg font-bold">{V.howTitle[locale]}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {V.how.map((h, n) => (
            <li key={h.t.en} className="border-t-2 border-sap-500 pt-5" data-reveal style={{ ["--i" as string]: n }}>
              <span className="num font-display text-3xl font-bold text-leaf-200">{String(n + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-xl font-bold">{h.t[locale]}</h3>
              <p className="mt-2 text-bark-700">{h.s[locale]}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container mt-20">
        <div className="relative grid items-center gap-8 overflow-hidden rounded-media bg-forest-900 p-8 text-white md:grid-cols-[auto_1fr_auto] md:p-12">
          <div className="bg-veins-light absolute inset-0" aria-hidden />
          <LogoMark tone="light" className="relative h-20 w-20" />
          <div className="relative">
            <h2 className="text-2xl font-bold">{T.parentTitle[locale]}</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-leaf-100/90">{T.parent[locale]}</p>
            <p className="mt-2 text-sm text-leaf-300">{locale === "ar" ? COMPANY.legalNameAr : COMPANY.legalName} · {locale === "ar" ? "س.ت" : "CR"} <span className="num">{COMPANY.registrationNumber}</span></p>
          </div>
          <a href={locale === "ar" ? COMPANY.parent.url : `${COMPANY.parent.url}/en`} className="btn relative border border-white/30 text-white hover:bg-white/10">{T.parentLink[locale]} <IconArrow className="h-4 w-4" /></a>
        </div>
      </section>
      <ProfileDownload locale={locale} className="mt-28" />
      <CtaBand locale={locale} />
    </>
  );
}
