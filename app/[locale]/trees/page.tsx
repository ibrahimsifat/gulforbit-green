import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/Cta";
import { Img } from "@/components/Img";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { serviceBySlug } from "@/content/services";
import { TREE_CATEGORIES, UI } from "@/content/site";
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
