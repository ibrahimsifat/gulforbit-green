import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";

const T = {
  title: { ar: "الشروط والأحكام", en: "Terms" },
  body: {
    ar: ["المعلومات في هذا الموقع عامة لوصف خدماتنا، ولا تمثل عرض سعر أو التزاماً بتوريد صنف أو مقاس معين.", "الأسعار والتوفر والمواعيد تُحدد في عرض السعر المكتوب لكل طلب، وهو المرجع عند الاتفاق.", "صور المشتل توضيحية للمخزون وقت التصوير، والصور المعتمدة لكل طلب تُرسل قبل التوريد."],
    en: ["Information on this website describes our services in general and is not a quotation or a commitment to supply a particular species or size.", "Prices, availability and dates are set in the written quotation for each request, which governs the agreement.", "Nursery photos illustrate stock at the time they were taken; photos for each order are sent before delivery."],
  },
};

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, path: "terms", title: T.title[locale], description: T.body[locale][0], noindex: true });
}

export default async function Page({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <div className="container prose-copy max-w-3xl space-y-4 py-10">
      <h1 className="text-3xl font-bold text-leaf-900">{T.title[locale]}</h1>
      {T.body[locale].map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
    </div>
  );
}
