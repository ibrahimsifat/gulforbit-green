import { FaqSearch } from "@/components/FaqSearch";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/Cta";
import { faqSchema } from "@/components/Faq";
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
  const general = { ar: "أسئلة عامة", en: "General" };
  const allGroups = [{ id: "general", title: general[locale], faqs: HOME_FAQS }, ...groups.filter((g) => g.faqs.length).map(({ s, faqs }) => ({ id: s.slug, title: s.name[locale], faqs }))];
  return (
    <>
      <JsonLd data={faqSchema(all, locale)} />
      <PageHero locale={locale} crumbs={[{ name: UI.nav.faq[locale], path: "faq" }]} title={UI.nav.faq[locale]} intro={T.desc[locale]} />
      <div className="container mt-12 max-w-4xl">
        <FaqSearch groups={allGroups} locale={locale} />
      </div>
      <CtaBand locale={locale} />
    </>
  );
}
