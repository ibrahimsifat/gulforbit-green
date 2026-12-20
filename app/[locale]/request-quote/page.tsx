import { IconPhone as Phone } from "@/components/icons";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { COMPANY, telHref } from "@/config/company";
import { HOME, UI } from "@/content/site";
import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";

const T = {
  title: { ar: "اطلب عرض سعر لتوريد أشجار ونباتات وتنسيق حدائق", en: "Request a Quote: Trees, Plants & Landscaping" },
  desc: {
    ar: "اطلب عرض سعر من جلف أوربت جرين عبر واتساب 053 242 9504: أرسل جدول الكميات أو الأصناف والمقاسات والكميات وموقع المشروع والموعد المطلوب.",
    en: "Request a quote from Gulf Orbit Green on WhatsApp +966 53 242 9504: send your BOQ, or species, sizes, quantities, site location and required date.",
  },
  h1: { ar: "اطلب عرض سعر", en: "Request a quote" },
  intro: {
    ar: "أسرع طريقة للحصول على عرض سعر هي إرسال طلب مكتمل على واتساب. يمكنك إرسال جدول الكميات أو المخطط كملف أو صورة، أو كتابة القائمة مباشرة.",
    en: "The fastest way to a quotation is a complete request on WhatsApp. Send the BOQ or drawing as a file or photo, or type the list directly.",
  },
  listTitle: { ar: "ضمّن في رسالتك", en: "Include in your message" },
  list: {
    ar: ["اسم الشركة واسم المسؤول", "الخدمة: توريد، زراعة، تنسيق حدائق، شبكات ري، أو أكثر من خدمة", "الأصناف والمقاسات والكميات، أو جدول الكميات", "موقع المشروع (المدينة والحي أو رابط الموقع)", "الموعد المطلوب، وهل التوريد على دفعات", "أي مواصفات خاصة من الاستشاري أو الجهة المالكة"],
    en: ["Company name and contact person", "Service: supply, planting, landscaping, irrigation, or several", "Species, sizes and quantities, or the BOQ", "Site location (city and district, or a map link)", "Required date, and whether delivery is phased", "Any special specification from the consultant or owner"],
  },
  template: { ar: "نموذج رسالة جاهز", en: "Ready-made message" },
  msg: {
    ar: "مرحباً جلف أوربت جرين،\nالشركة: \nالخدمة المطلوبة: \nالأصناف والمقاسات والكميات: \nموقع المشروع: \nالموعد المطلوب: ",
    en: "Hello Gulf Orbit Green,\nCompany: \nService needed: \nSpecies, sizes and quantities: \nSite location: \nRequired date: ",
  },
  useTemplate: { ar: "أرسل النموذج على واتساب", en: "Send this template on WhatsApp" },
};

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, path: "request-quote", title: T.title[locale], description: T.desc[locale] });
}

export default async function RequestQuotePage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <div className="container max-w-4xl py-10">
      <Breadcrumbs locale={locale} items={[{ name: UI.nav.quote[locale], path: "request-quote" }]} />
      <h1 className="mt-4 text-3xl font-bold text-leaf-900 md:text-4xl">{T.h1[locale]}</h1>
      <p className="mt-4 text-lg leading-relaxed text-gray-700">{T.intro[locale]}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <WhatsAppButton message={HOME.waMessage[locale]} label={UI.whatsappCta[locale]} />
        <a href={telHref} data-event="phone_click" className="inline-flex items-center gap-2 rounded-lg border border-leaf-200 bg-white px-5 py-3 font-semibold text-leaf-800 hover:bg-leaf-50" dir="ltr">
          <Phone className="h-5 w-5" aria-hidden /> {locale === "ar" ? COMPANY.phoneLocal : COMPANY.phone}
        </a>
      </div>
      <section className="mt-10 rounded-2xl bg-white p-6 ring-1 ring-leaf-100">
        <h2 className="text-xl font-bold text-leaf-900">{T.listTitle[locale]}</h2>
        <ol className="mt-4 list-decimal space-y-2 ps-5 text-gray-700">
          {T.list[locale].map((i) => <li key={i}>{i}</li>)}
        </ol>
      </section>
      <section className="mt-6 rounded-2xl bg-leaf-50 p-6">
        <h2 className="text-xl font-bold text-leaf-900">{T.template[locale]}</h2>
        <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-white p-4 font-sans text-gray-700">{T.msg[locale]}</pre>
        <WhatsAppButton message={T.msg[locale]} label={T.useTemplate[locale]} className="mt-4" />
      </section>
    </div>
  );
}
