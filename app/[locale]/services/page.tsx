import { CtaBand } from "@/components/Cta";
import { PageHero } from "@/components/PageHero";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { ServiceRows } from "@/components/ServiceRows";
import { HOME_V1 as H } from "@/content/home";
import { UI } from "@/content/site";
import { SERVICES } from "@/content/services";
import { JsonLd } from "@/components/JsonLd";
import { itemListSchema } from "@/lib/seo/itemlist";
import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";

const T = {
  title: { ar: "خدمات توريد النباتات وتنسيق الحدائق للشركات", en: "Plant Supply & Landscaping Services for Businesses" },
  desc: {
    ar: "خدمات جلف أوربت جرين للشركات والمقاولين: توريد الشتلات والأشجار والنخيل، الزراعة، تنسيق الحدائق للمشاريع، وتركيب شبكات الري في الرياض وخارجها.",
    en: "Gulf Orbit Green services for businesses and contractors: seedling, tree and palm supply, planting, project landscaping and irrigation installation in Riyadh and beyond.",
  },
  h1: { ar: "خدماتنا للشركات والمقاولين", en: "Our services for businesses and contractors" },
  intro: {
    ar: "نوفر ونزرع الشتلات والأشجار والنخيل، وننفذ تنسيق الحدائق وشبكات الري حسب احتياج المشروع. يمكن طلب كل خدمة منفصلة، أو جمعها في طلب واحد ليكون لديك مورد واحد من التوريد حتى الري. اختر الخدمة لمعرفة ما تشمله وما الذي ترسله لنا للحصول على عرض سعر دقيق.",
    en: "We supply and plant seedlings, trees and palms, and carry out landscaping and irrigation to suit each project. Order any service on its own, or combine them so one supplier covers everything from plants to irrigation. Choose a service to see what it includes and what to send us for an accurate quotation.",
  },
};

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, path: "services", title: T.title[locale], description: T.desc[locale] });
}

export default async function ServicesPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <JsonLd data={itemListSchema(locale, T.h1[locale], SERVICES.map((sv) => ({ name: sv.name[locale], path: `services/${sv.slug}` })))} />
      <PageHero locale={locale} crumbs={[{ name: UI.nav.services[locale], path: "services" }]} eyebrow={H.servicesEyebrow[locale]} title={T.h1[locale]} intro={T.intro[locale]} image="drip-irrigated-rows" />
      <section className="container mt-8" aria-label={T.h1[locale]}>
        <ServiceRows locale={locale} Hn="h2" />
      </section>
      <section className="container mt-24" aria-labelledby="proc">
        <p className="eyebrow">{H.flowEyebrow[locale]}</p>
        <h2 id="proc" className="mt-3 text-display-lg font-bold">{H.flowTitle[locale]}</h2>
        <div className="mt-12"><ProcessTimeline locale={locale} /></div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
