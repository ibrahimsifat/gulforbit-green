import { CoverageMap } from "@/components/home/CoverageMap";
import { IconClock, IconMail, IconPhone, IconPin, IconTruckTree, IconWhatsApp } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { OpenNow } from "@/components/OpenNow";
import { PageHero } from "@/components/PageHero";
import { COMPANY, mailHref, telHref } from "@/config/company";
import { UI } from "@/content/site";
import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";
import { entityGraph } from "@/lib/seo/entity";
import { composeWhatsApp } from "@/lib/whatsapp";

// Street address and map pin: pending from the owner (business-goals.md).
const T = {
  title: { ar: "تواصل معنا | جلف أوربت جرين بالرياض", en: "Contact Gulf Orbit Green, Riyadh" },
  desc: {
    ar: "تواصل مع جلف أوربت جرين لتوريد الشتلات والأشجار والنخيل وتنسيق الحدائق وشبكات الري: الجوال وواتساب 053 242 9504. نخدم الرياض وخارجها.",
    en: "Contact Gulf Orbit Green for seedling, tree and palm supply, landscaping and irrigation: mobile and WhatsApp +966 53 242 9504. Serving Riyadh and beyond.",
  },
  eyebrow: { ar: "نرد على الطلبات في ساعات العمل", en: "We answer requests in working hours" },
  h1: { ar: "تواصل معنا", en: "Contact us" },
  intro: { ar: "للطلبات وعروض الأسعار، راسلنا على واتساب أو اتصل بنا مباشرة.", en: "For orders and quotations, message us on WhatsApp or call us directly." },
  mobile: { ar: "الجوال", en: "Mobile" },
  wa: { ar: "واتساب", en: "WhatsApp" },
  waText: { ar: "ابدأ محادثة", en: "Start a chat" },
  email: { ar: "البريد الإلكتروني", en: "Email" },
  hours: { ar: "ساعات العمل", en: "Working hours" },
  hoursText: { ar: "الأحد إلى الخميس، 8 صباحاً إلى 5 مساءً", en: "Sunday to Thursday, 8:00 am to 5:00 pm" },
  nursery: { ar: "المشتل", en: "Nursery" },
  nurseryText: { ar: "الرياض", en: "Riyadh" },
  area: { ar: "نطاق الخدمة", en: "Service area" },
  areaText: { ar: "الرياض والخرج وخارجهما", en: "Riyadh, Al-Kharj and beyond" },
};

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, path: "contact", title: T.title[locale], description: T.desc[locale] });
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const rows = [
    { Icon: IconPhone, k: T.mobile[locale], v: <a href={telHref} data-event="phone_click" dir="ltr" className="num link-grow">{locale === "ar" ? COMPANY.phoneLocal : COMPANY.phone}</a> },
    { Icon: IconWhatsApp, k: T.wa[locale], v: <a href={composeWhatsApp(locale, {})} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="link-grow">{T.waText[locale]}</a> },
    { Icon: IconMail, k: T.email[locale], v: <a href={mailHref} dir="ltr" className="link-grow">{COMPANY.email}</a> },
    { Icon: IconClock, k: T.hours[locale], v: <span className="flex flex-wrap items-center gap-2">{T.hoursText[locale]} <OpenNow locale={locale} /></span> },
    { Icon: IconPin, k: T.nursery[locale], v: T.nurseryText[locale] },
    { Icon: IconTruckTree, k: T.area[locale], v: T.areaText[locale] },
  ];
  return (
    <>
      <JsonLd data={entityGraph(locale)} />
      <PageHero locale={locale} crumbs={[{ name: UI.nav.contact[locale], path: "contact" }]} eyebrow={T.eyebrow[locale]} title={T.h1[locale]} intro={T.intro[locale]}>
        <a href={composeWhatsApp(locale, {})} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp"><IconWhatsApp className="h-5 w-5" /> {UI.whatsappCta[locale]}</a>
        <a href={telHref} data-event="phone_click" className="btn-ghost"><IconPhone className="h-5 w-5 text-sap-500" /> {UI.call[locale]}</a>
      </PageHero>
      <section className="container mt-14 grid items-start gap-12 lg:grid-cols-[1fr_440px]">
        <dl className="divide-y divide-forest-700/10 border-y border-forest-700/10">
          {rows.map(({ Icon, k, v }, n) => (
            <div key={k} className="grid gap-2 py-5 sm:grid-cols-[200px_1fr] sm:items-center" data-reveal style={{ ["--i" as string]: n }}>
              <dt className="flex items-center gap-3 text-sm font-semibold text-bark-500"><Icon className="h-6 w-6 text-sap-500" /> {k}</dt>
              <dd className="font-display text-lg font-semibold text-forest-900">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="overflow-hidden rounded-media" data-reveal><CoverageMap locale={locale} /></div>
      </section>
    </>
  );
}
