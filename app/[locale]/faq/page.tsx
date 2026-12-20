import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/Cta";
import { FaqList, faqSchema } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { SERVICES } from "@/content/services";
import { HOME_FAQS, UI } from "@/content/site";
import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";

const T = {
  title: { ar: "أسئلة شائعة عن توريد الأشجار وتنسيق الحدائق", en: "FAQ: Tree Supply, Planting & Landscaping" },
  desc: {
    ar: "إجابات عن الأسئلة الشائعة حول توريد الشتلات والأشجار والنخيل، والزراعة، وتنسيق الحدائق للمشاريع، وتركيب شبكات الري مع جلف أوربت جرين في الرياض.",
    en: "Answers to common questions about seedling, tree and palm supply, planting, project landscaping and irrigation installation with Gulf Orbit Green in Riyadh.",
  },
};

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, path: "faq", title: T.title[locale], description: T.desc[locale] });
}

export default async function FaqPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  // One question appears once on this page even if several services share it.
  const seen = new Set(HOME_FAQS.map((f) => f.q.en));
  const groups = SERVICES.map((s) => ({ s, faqs: s.faqs.filter((f) => !seen.has(f.q.en) && seen.add(f.q.en)) }));
  const all = [...HOME_FAQS, ...groups.flatMap((g) => g.faqs)];
  return (
    <>
      <JsonLd data={faqSchema(all, locale)} />
      <div className="container max-w-4xl py-10">
        <Breadcrumbs locale={locale} items={[{ name: UI.nav.faq[locale], path: "faq" }]} />
        <h1 className="mt-4 text-3xl font-bold text-leaf-900 md:text-4xl">{UI.nav.faq[locale]}</h1>
        <section className="mt-8"><FaqList faqs={HOME_FAQS} locale={locale} /></section>
        {groups.filter((g) => g.faqs.length).map(({ s, faqs }) => (
          <section key={s.slug} className="mt-10">
            <h2 className="mb-4 text-2xl font-bold text-leaf-900">{s.name[locale]}</h2>
            <FaqList faqs={faqs} locale={locale} />
          </section>
        ))}
      </div>
      <CtaBand locale={locale} />
    </>
  );
}
