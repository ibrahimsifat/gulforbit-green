import { IconPhone as Phone } from "@/components/icons";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { COMPANY, mailHref, telHref } from "@/config/company";
import { HOME, UI } from "@/content/site";
import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";
import { entityGraph } from "@/lib/seo/entity";

// Street address and map pin: pending from the owner (business-goals.md).
const T = {
  title: { ar: "تواصل معنا | جلف أوربت جرين بالرياض", en: "Contact Gulf Orbit Green, Riyadh" },
  desc: {
    ar: "تواصل مع جلف أوربت جرين لتوريد الشتلات والأشجار والنخيل وتنسيق الحدائق وشبكات الري: الجوال وواتساب 053 242 9504. نخدم الرياض وخارجها.",
    en: "Contact Gulf Orbit Green for seedling, tree and palm supply, landscaping and irrigation: mobile and WhatsApp +966 53 242 9504. Serving Riyadh and beyond.",
  },
  h1: { ar: "تواصل معنا", en: "Contact us" },
  intro: { ar: "للطلبات وعروض الأسعار، راسلنا على واتساب أو اتصل بنا مباشرة.", en: "For orders and quotations, message us on WhatsApp or call us directly." },
  area: { ar: "نطاق الخدمة", en: "Service area" },
  areaText: { ar: "الرياض والخرج وخارجهما", en: "Riyadh, Al-Kharj and beyond" },
  email: { ar: "البريد الإلكتروني", en: "Email" },
  hours: { ar: "ساعات العمل", en: "Working hours" },
  hoursText: { ar: "الأحد إلى الخميس، 8 صباحاً إلى 5 مساءً", en: "Sunday to Thursday, 8:00 am to 5:00 pm" },
  nursery: { ar: "المشتل", en: "Nursery" },
  nurseryText: { ar: "الرياض", en: "Riyadh" },
};

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, path: "contact", title: T.title[locale], description: T.desc[locale] });
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <JsonLd data={entityGraph(locale)} />
      <div className="container max-w-3xl py-10">
        <Breadcrumbs locale={locale} items={[{ name: UI.nav.contact[locale], path: "contact" }]} />
        <h1 className="mt-4 text-3xl font-bold text-leaf-900 md:text-4xl">{T.h1[locale]}</h1>
        <p className="mt-4 text-lg text-gray-700">{T.intro[locale]}</p>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 ring-1 ring-leaf-100">
            <dt className="text-sm text-gray-500">{UI.mobile[locale]} / {UI.whatsapp[locale]}</dt>
            <dd className="mt-1 text-xl font-bold text-leaf-900" dir="ltr"><a href={telHref} data-event="phone_click">{locale === "ar" ? COMPANY.phoneLocal : COMPANY.phone}</a></dd>
          </div>
          <div className="rounded-2xl bg-white p-6 ring-1 ring-leaf-100">
            <dt className="text-sm text-gray-500">{T.email[locale]}</dt>
            <dd className="mt-1 text-xl font-bold text-leaf-900" dir="ltr"><a href={mailHref}>{COMPANY.email}</a></dd>
          </div>
          <div className="rounded-2xl bg-white p-6 ring-1 ring-leaf-100">
            <dt className="text-sm text-gray-500">{T.hours[locale]}</dt>
            <dd className="mt-1 text-lg font-bold text-leaf-900">{T.hoursText[locale]}</dd>
          </div>
          <div className="rounded-2xl bg-white p-6 ring-1 ring-leaf-100">
            <dt className="text-sm text-gray-500">{T.nursery[locale]}</dt>
            <dd className="mt-1 text-xl font-bold text-leaf-900">{T.nurseryText[locale]}</dd>
          </div>
          <div className="rounded-2xl bg-white p-6 ring-1 ring-leaf-100">
            <dt className="text-sm text-gray-500">{T.area[locale]}</dt>
            <dd className="mt-1 text-xl font-bold text-leaf-900">{T.areaText[locale]}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppButton message={HOME.waMessage[locale]} label={UI.whatsappCta[locale]} />
          <a href={telHref} data-event="phone_click" className="inline-flex items-center gap-2 rounded-lg border border-leaf-200 bg-white px-5 py-3 font-semibold text-leaf-800 hover:bg-leaf-50">
            <Phone className="h-5 w-5" aria-hidden /> {UI.call[locale]}
          </a>
        </div>
      </div>
    </>
  );
}
