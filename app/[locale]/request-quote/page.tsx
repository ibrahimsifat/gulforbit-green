import { IconBoq, IconPhone, IconWhatsApp } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { CopyTemplate } from "@/components/quote/CopyTemplate";
import { StepRequest } from "@/components/quote/StepRequest";
import { COMPANY, telHref, whatsAppHref } from "@/config/company";
import { HOME_V1 as H } from "@/content/home";
import { UI } from "@/content/site";
import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";

const T = {
  title: { ar: "اطلب عرض سعر لتوريد أشجار ونباتات وتنسيق حدائق", en: "Request a Quote: Trees, Plants & Landscaping" },
  desc: {
    ar: "اطلب عرض سعر من جلف أوربت جرين عبر واتساب 053 242 9504: أرسل جدول الكميات أو الأصناف والمقاسات والكميات وموقع المشروع والموعد المطلوب.",
    en: "Request a quote from Gulf Orbit Green on WhatsApp +966 53 242 9504: send your BOQ, or species, sizes, quantities, site location and required date.",
  },
  eyebrow: { ar: "طريقتان للطلب", en: "Two ways to request" },
  h1: { ar: "اطلب عرض سعر", en: "Request a quote" },
  intro: {
    ar: "ابنِ طلبك خطوة بخطوة ليُرسل كرسالة واتساب مرتبة، أو أرسل جدول الكميات أو المخطط مباشرة كملف أو صورة.",
    en: "Build your request step by step and it is sent as a tidy WhatsApp message, or send your BOQ or drawing directly as a file or photo.",
  },
  boqTitle: { ar: "عندك جدول كميات؟", en: "Have a BOQ?" },
  boqText: { ar: "أرسله كما هو على واتساب (PDF أو Excel أو صورة)، مع موقع المشروع والموعد.", en: "Send it as is on WhatsApp (PDF, Excel or photo) with the site location and date." },
  boqBtn: { ar: "أرسل جدول الكميات", en: "Send your BOQ" },
  boqMsg: { ar: "مرحباً جلف أوربت جرين، أرفقت جدول الكميات لطلب عرض سعر. موقع المشروع: ", en: "Hello Gulf Orbit Green, I'm attaching our BOQ for a quotation. Site location: " },
  listTitle: { ar: "ضمّن في رسالتك", en: "Include in your message" },
  list: {
    ar: ["اسم الشركة واسم المسؤول", "الخدمة: توريد، زراعة، تنسيق حدائق، شبكات ري، أو أكثر من خدمة", "الأصناف والمقاسات والكميات، أو جدول الكميات", "موقع المشروع (المدينة والحي أو رابط الموقع)", "الموعد المطلوب، وهل التوريد على دفعات", "أي مواصفات خاصة من الاستشاري أو الجهة المالكة"],
    en: ["Company name and contact person", "Service: supply, planting, landscaping, irrigation, or several", "Species, sizes and quantities, or the BOQ", "Site location (city and district, or a map link)", "Required date, and whether delivery is phased", "Any special specification from the consultant or owner"],
  },
  template: {
    ar: "مرحباً جلف أوربت جرين،\nالشركة: \nالخدمة المطلوبة: \nالأصناف والمقاسات والكميات: \nموقع المشروع: \nالموعد المطلوب: ",
    en: "Hello Gulf Orbit Green,\nCompany: \nService needed: \nSpecies, sizes and quantities: \nSite location: \nRequired date: ",
  },
  copy: { ar: "انسخ نموذج الرسالة", en: "Copy message template" },
  copied: { ar: "تم النسخ", en: "Copied" },
  callTitle: { ar: "تفضّل الاتصال؟", en: "Prefer to call?" },
};

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, path: "request-quote", title: T.title[locale], description: T.desc[locale] });
}

export default async function RequestQuotePage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: UI.nav.quote[locale], path: "request-quote" }]} eyebrow={T.eyebrow[locale]} title={T.h1[locale]} intro={T.intro[locale]} />
      <div className="container mt-12 grid items-start gap-8 lg:grid-cols-[1fr_380px]">
        <StepRequest locale={locale} />
        <aside className="space-y-4">
          <section className="relative overflow-hidden rounded-media bg-forest-900 p-6 text-white" aria-labelledby="boq">
            <div className="bg-veins-light absolute inset-0" aria-hidden />
            <div className="relative">
              <IconBoq className="h-10 w-10 text-leaf-300" />
              <h2 id="boq" className="mt-4 text-xl font-bold">{T.boqTitle[locale]}</h2>
              <p className="mt-2 text-sm text-leaf-100/90">{T.boqText[locale]}</p>
              <a href={whatsAppHref(T.boqMsg[locale])} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp mt-5 w-full"><IconWhatsApp className="h-5 w-5" /> {T.boqBtn[locale]}</a>
            </div>
          </section>
          <section className="rounded-media bg-white p-6 ring-1 ring-forest-700/10" aria-labelledby="inc">
            <h2 id="inc" className="font-display text-lg font-semibold">{T.listTitle[locale]}</h2>
            <ol className="mt-3 space-y-2 text-sm text-bark-700">
              {T.list[locale].map((x, n) => <li key={x} className="flex gap-2"><span className="num font-semibold text-sap-600">{n + 1}.</span>{x}</li>)}
            </ol>
            <div className="mt-4"><CopyTemplate text={T.template[locale]} label={T.copy[locale]} done={T.copied[locale]} /></div>
          </section>
          <section className="rounded-media bg-white p-6 ring-1 ring-forest-700/10" aria-labelledby="call">
            <h2 id="call" className="font-display text-lg font-semibold">{T.callTitle[locale]}</h2>
            <a href={telHref} data-event="phone_click" className="mt-3 inline-flex items-center gap-2 text-2xl font-bold text-forest-900 hover:text-sap-600" dir="ltr"><IconPhone className="h-6 w-6 text-sap-500" /> <span className="num">{locale === "ar" ? COMPANY.phoneLocal : COMPANY.phone}</span></a>
          </section>
        </aside>
      </div>
      <section className="container mt-24" aria-labelledby="proc">
        <p className="eyebrow">{H.flowEyebrow[locale]}</p>
        <h2 id="proc" className="mt-3 text-display-lg font-bold">{H.flowTitle[locale]}</h2>
        <div className="mt-12"><ProcessTimeline locale={locale} /></div>
      </section>
    </>
  );
}
