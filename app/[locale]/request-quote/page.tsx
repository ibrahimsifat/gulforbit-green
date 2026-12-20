import { IconBoq, IconPhone, IconWhatsApp } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { QuickRequest } from "@/components/quote/QuickRequest";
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
  eyebrow: { ar: "طلب سريع", en: "Quick request" },
  h1: { ar: "اطلب عرض سعر", en: "Request a quote" },
  intro: {
    ar: "اختر الخدمة وموقع المشروع، ثم اضغط إرسال. تصلنا رسالتك على واتساب جاهزة، ونرد عليك بالتفاصيل.",
    en: "Pick the service and the site, then press send. Your message reaches us on WhatsApp ready to go, and we reply with the details.",
  },
  boqTitle: { ar: "عندك جدول كميات أو مخطط؟", en: "Have a BOQ or drawing?" },
  boqText: { ar: "أرسله كما هو على واتساب: PDF أو Excel أو صورة.", en: "Send it as is on WhatsApp: PDF, Excel or a photo." },
  boqBtn: { ar: "أرسل الملف على واتساب", en: "Send the file on WhatsApp" },
  boqMsg: { ar: "مرحباً جلف أوربت جرين، أرفقت جدول الكميات لطلب عرض سعر.", en: "Hello Gulf Orbit Green, I'm attaching our BOQ for a quotation." },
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
      <div className="container mt-12 grid items-start gap-6 lg:grid-cols-[1fr_340px]">
        <QuickRequest locale={locale} />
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
