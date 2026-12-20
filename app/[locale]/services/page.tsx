import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/Cta";
import { ServiceIcon } from "@/components/Icon";
import { Img } from "@/components/Img";
import { SERVICES } from "@/content/services";
import { UI } from "@/content/site";
import { href } from "@/lib/i18n";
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
    <div className="container py-10">
      <Breadcrumbs locale={locale} items={[{ name: UI.nav.services[locale], path: "services" }]} />
      <h1 className="mt-4 text-3xl font-bold text-leaf-900 md:text-4xl">{T.h1[locale]}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-700">{T.intro[locale]}</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {SERVICES.map((s) => (
          <Link key={s.slug} href={href(locale, `services/${s.slug}`)} className="group grid overflow-hidden rounded-2xl border border-leaf-100 bg-white transition hover:border-leaf-500 hover:shadow-md sm:grid-cols-[160px_1fr]">
            <Img name={s.image} alt={s.name[locale]} sizes="160px" className="h-48 w-full sm:h-full" />
            <div className="p-6">
              <span className="inline-flex rounded-lg bg-leaf-50 p-2 text-leaf-700"><ServiceIcon name={s.icon} className="h-5 w-5" /></span>
              <h2 className="mt-3 text-xl font-bold text-leaf-900">{s.name[locale]}</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.answer[locale]}</p>
            </div>
          </Link>
        ))}
      </div>
      <CtaBand locale={locale} />
    </div>
  );
}
