import { ProfileDownload } from "@/components/ProfileDownload";
import { FaqList, faqSchema } from "@/components/Faq";
import { CoverageMap } from "@/components/home/CoverageMap";
import { HoursTable } from "@/components/HoursTable";
import { IconBoq, IconBuilding, IconCameraLeaf, IconClock, IconMail, IconPhone, IconPin, IconTag, IconTruckTree, IconWhatsApp } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { OpenNow } from "@/components/OpenNow";
import { PageHero } from "@/components/PageHero";
import { COMPANY, mailHref, telHref } from "@/config/company";
import type { Faq } from "@/content/services";
import { UI } from "@/content/site";
import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata, getCanonicalUrl } from "@/lib/seo";
import { BUSINESS_ID, entityGraph } from "@/lib/seo/entity";
import { composeWhatsApp } from "@/lib/whatsapp";

// Street address and map pin: pending from the owner (business-goals.md Q2/Q3).
const T = {
  title: { ar: "تواصل معنا | جلف أوربت جرين بالرياض", en: "Contact Gulf Orbit Green, Riyadh" },
  desc: {
    ar: "تواصل مع جلف أوربت جرين لتوريد الشتلات والأشجار والنخيل وتنسيق الحدائق وشبكات الري: الجوال وواتساب 053 242 9504. نخدم الرياض وخارجها.",
    en: "Contact Gulf Orbit Green for seedling, tree and palm supply, landscaping and irrigation: mobile and WhatsApp +966 53 242 9504. Serving Riyadh and beyond.",
  },
  eyebrow: { ar: "واتساب، اتصال، أو بريد", en: "WhatsApp, call or email" },
  h1: { ar: "تواصل معنا", en: "Contact us" },
  intro: { ar: "أسرع طريق لعرض السعر هو واتساب: أرسل جدول الكميات أو قائمة الأصناف مع موقع المشروع والموعد. للاستفسارات العاجلة اتصل بنا مباشرة.", en: "The fastest route to a quotation is WhatsApp: send your BOQ or species list with the site location and date. For urgent questions, call us directly." },
  quick: { ar: "طرق التواصل", en: "Ways to reach us" },
  waTitle: { ar: "واتساب", en: "WhatsApp" }, waText: { ar: "أرسل الطلب والملفات والصور", en: "Send requests, files and photos" },
  callTitle: { ar: "اتصال", en: "Call" },
  mailTitle: { ar: "البريد الإلكتروني", en: "Email" }, mailText: { ar: "للعروض الرسمية والمستندات", en: "For formal quotations and documents" },
  saveTitle: { ar: "احفظ جهة الاتصال", en: "Save our contact" }, saveText: { ar: "بطاقة جهة اتصال لهاتفك", en: "Contact card for your phone" }, saveBtn: { ar: "تنزيل البطاقة", en: "Download card" },
  qrTitle: { ar: "امسح للمراسلة على واتساب", en: "Scan to message on WhatsApp" },
  qrText: { ar: "صوّر الرمز بكاميرا الجوال، أو اطبعه على لوحة الموقع وعروضك.", en: "Point your phone camera at the code, or print it on site boards and your proposals." },
  details: { ar: "البيانات", en: "Details" },
  hours: { ar: "ساعات العمل", en: "Working hours" },
  nursery: { ar: "المشتل", en: "Nursery" }, nurseryText: { ar: "الرياض", en: "Riyadh" },
  area: { ar: "نطاق الخدمة", en: "Service area" }, areaText: { ar: "الرياض والخرج وخارجهما", en: "Riyadh, Al-Kharj and beyond" },
  company: { ar: "الشركة", en: "Company" },
  companyText: { ar: "علامة تابعة لشركة جلف أوربت · س.ت 7023622322", en: "A brand of Gulf Orbit Company · CR 7023622322" },
  nextTitle: { ar: "ماذا يحدث بعد رسالتك", en: "What happens after you message" },
  next: [
    { icon: "boq", t: { ar: "نراجع الطلب", en: "We review your request" }, s: { ar: "نقرأ الجدول أو القائمة ونسأل عن أي معلومة ناقصة.", en: "We read your BOQ or list and ask about anything missing." } },
    { icon: "tag", t: { ar: "نطابق مع المخزون", en: "We match it to stock" }, s: { ar: "نؤكد المتاح ونقترح بدائل لما لا يتوفر.", en: "We confirm what's available and propose alternatives." } },
    { icon: "camera", t: { ar: "عرض سعر وصور", en: "Quotation and photos" }, s: { ar: "عرض بالبنود مع صور للأصناف المختارة.", en: "An itemised quote with photos of the selected stock." } },
    { icon: "truck", t: { ar: "جدولة التوريد", en: "Delivery scheduling" }, s: { ar: "بعد الموافقة نحدد مواعيد الدفعات مع فريق الموقع.", en: "After approval we set delivery dates with your site team." } },
  ],
  faqTitle: { ar: "أسئلة عن التواصل", en: "Questions about contacting us" },
};

const CONTACT_FAQS: Faq[] = [
  { q: { ar: "ما أسرع طريقة للحصول على عرض سعر؟", en: "What's the fastest way to get a quote?" }, a: { ar: "واتساب على 053 242 9504 مع جدول الكميات أو قائمة الأصناف والمقاسات وموقع المشروع والموعد.", en: "WhatsApp +966 53 242 9504 with your BOQ or species list, sizes, site location and date." } },
  { q: { ar: "هل يمكن إرسال المخططات وجداول الكميات؟", en: "Can I send drawings and BOQs?" }, a: { ar: "نعم، كملف PDF أو Excel أو صورة على واتساب أو البريد الإلكتروني.", en: "Yes, as PDF, Excel or photos on WhatsApp or by email." } },
  { q: { ar: "هل ترسلون عرض السعر بالبريد؟", en: "Do you send quotations by email?" }, a: { ar: "نعم، عند الطلب نرسل العرض الرسمي إلى بريد شركتكم.", en: "Yes, on request we send the formal quotation to your company email." } },
  { q: { ar: "هل أستطيع زيارة المشتل؟", en: "Can I visit the nursery?" }, a: { ar: "نعم بموعد مسبق؛ راسلنا على واتساب لترتيب الزيارة واختيار الأشجار.", en: "Yes, by appointment; message us on WhatsApp to arrange a visit and select trees." } },
];

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, path: "contact", title: T.title[locale], description: T.desc[locale] });
}

const NEXT_ICONS = { boq: IconBoq, tag: IconTag, camera: IconCameraLeaf, truck: IconTruckTree } as const;

export default async function ContactPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const wa = composeWhatsApp(locale, {});
  const phone = locale === "ar" ? COMPANY.phoneLocal : COMPANY.phone;
  const contactSchema = { "@context": "https://schema.org", "@type": "ContactPage", url: getCanonicalUrl(locale, "contact"), name: T.h1[locale], inLanguage: locale, about: { "@id": BUSINESS_ID } };
  const card = "group flex flex-col rounded-media bg-white p-6 ring-1 ring-forest-700/10 transition-shadow hover:shadow-raise";
  return (
    <>
      <JsonLd data={entityGraph(locale)} />
      <JsonLd data={contactSchema} />
      <JsonLd data={faqSchema(CONTACT_FAQS, locale)} />
      <PageHero locale={locale} crumbs={[{ name: UI.nav.contact[locale], path: "contact" }]} eyebrow={T.eyebrow[locale]} title={T.h1[locale]} intro={T.intro[locale]}>
        <a href={wa} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp"><IconWhatsApp className="h-5 w-5" /> {UI.whatsappCta[locale]}</a>
        <a href={telHref} data-event="phone_click" className="btn-ghost"><IconPhone className="h-5 w-5 text-sap-500" /> <span className="num" dir="ltr">{phone}</span></a>
        <OpenNow locale={locale} />
      </PageHero>

      <section className="container mt-14" aria-labelledby="quick">
        <h2 id="quick" className="sr-only">{T.quick[locale]}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a href={wa} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className={card} data-reveal>
            <IconWhatsApp className="h-9 w-9 text-whatsapp" />
            <span className="mt-4 font-display text-lg font-semibold">{T.waTitle[locale]}</span>
            <span className="num mt-1 text-forest-900" dir="ltr">{phone}</span>
            <span className="mt-1 text-sm text-bark-500">{T.waText[locale]}</span>
          </a>
          <a href={telHref} data-event="phone_click" className={card} data-reveal style={{ ["--i" as string]: 1 }}>
            <IconPhone className="h-9 w-9 text-sap-500" />
            <span className="mt-4 font-display text-lg font-semibold">{T.callTitle[locale]}</span>
            <span className="num mt-1 text-forest-900" dir="ltr">{phone}</span>
            <span className="mt-1 text-sm text-bark-500">{T.hours[locale]}: {locale === "ar" ? "الأحد – الخميس" : "Sun – Thu"}</span>
          </a>
          <a href={mailHref} className={card} data-reveal style={{ ["--i" as string]: 2 }}>
            <IconMail className="h-9 w-9 text-sap-500" />
            <span className="mt-4 font-display text-lg font-semibold">{T.mailTitle[locale]}</span>
            <span className="mt-1 break-all text-forest-900" dir="ltr">{COMPANY.email}</span>
            <span className="mt-1 text-sm text-bark-500">{T.mailText[locale]}</span>
          </a>
          <a href="/gulforbit-green.vcf" download className={card} data-reveal style={{ ["--i" as string]: 3 }}>
            <IconBuilding className="h-9 w-9 text-sap-500" />
            <span className="mt-4 font-display text-lg font-semibold">{T.saveTitle[locale]}</span>
            <span className="mt-1 text-sm text-bark-500">{T.saveText[locale]}</span>
            <span className="mt-3 text-sm font-semibold text-sap-600 group-hover:underline">{T.saveBtn[locale]} (.vcf)</span>
          </a>
        </div>
      </section>

      <ProfileDownload locale={locale} className="mt-16" />

      <section className="container mt-16 grid items-start gap-8 lg:grid-cols-3" aria-labelledby="det">
        <div className="lg:col-span-2">
          <h2 id="det" className="text-display-lg font-bold">{T.details[locale]}</h2>
          <dl className="mt-6 divide-y divide-forest-700/10 border-y border-forest-700/10">
            {[
              [IconPin, T.nursery[locale], T.nurseryText[locale]],
              [IconTruckTree, T.area[locale], T.areaText[locale]],
              [IconBuilding, T.company[locale], T.companyText[locale]],
            ].map(([Icon, k, v]) => {
              const I = Icon as typeof IconPin;
              return (
                <div key={k as string} className="grid gap-2 py-5 sm:grid-cols-[200px_1fr] sm:items-center">
                  <dt className="flex items-center gap-3 text-sm font-semibold text-bark-500"><I className="h-6 w-6 text-sap-500" /> {k as string}</dt>
                  <dd className="font-display text-lg font-semibold">{v as string}</dd>
                </div>
              );
            })}
          </dl>
          <h3 className="mt-10 flex items-center gap-2 text-xl font-bold"><IconClock className="h-6 w-6 text-sap-500" /> {T.hours[locale]}</h3>
          <div className="mt-4 overflow-hidden rounded-media bg-white ring-1 ring-forest-700/10"><HoursTable locale={locale} /></div>
        </div>
        <aside className="rounded-media bg-forest-900 p-6 text-center text-white">
          <p className="font-display text-lg font-semibold">{T.qrTitle[locale]}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/whatsapp-qr.svg" alt={T.qrTitle[locale]} width={220} height={220} className="mx-auto mt-5 w-52 rounded-media bg-white p-3" loading="lazy" />
          <p className="mt-4 text-sm text-leaf-100/90">{T.qrText[locale]}</p>
          <a href="/whatsapp-qr.svg" download="gulforbit-green-whatsapp-qr.svg" className="mt-4 inline-block text-sm font-semibold text-leaf-300 hover:underline">{locale === "ar" ? "تنزيل الرمز (SVG)" : "Download code (SVG)"}</a>
        </aside>
      </section>

      <section className="container mt-20" aria-labelledby="next">
        <h2 id="next" className="text-display-lg font-bold">{T.nextTitle[locale]}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-4">
          {T.next.map((st, i) => {
            const I = NEXT_ICONS[st.icon as keyof typeof NEXT_ICONS];
            return (
              <li key={st.t.en} className="border-t-2 border-sap-500 pt-5" data-reveal style={{ ["--i" as string]: i }}>
                <I className="h-8 w-8 text-sap-500" />
                <h3 className="mt-3 font-display text-lg font-semibold">{st.t[locale]}</h3>
                <p className="mt-1 text-sm text-bark-700">{st.s[locale]}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="container mt-20 grid items-start gap-12 lg:grid-cols-2" aria-labelledby="cfaq">
        <div>
          <h2 id="cfaq" className="text-display-lg font-bold">{T.faqTitle[locale]}</h2>
          <div className="mt-6"><FaqList faqs={CONTACT_FAQS} locale={locale} /></div>
        </div>
        <div className="overflow-hidden rounded-media" data-reveal><CoverageMap locale={locale} /></div>
      </section>
    </>
  );
}
