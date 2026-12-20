import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";

const T = {
  title: { ar: "سياسة الخصوصية", en: "Privacy policy" },
  body: {
    ar: ["لا يجمع هذا الموقع بيانات شخصية عبر نماذج. عند تواصلك معنا عبر واتساب أو الهاتف نستخدم بياناتك فقط للرد على طلبك وإعداد عرض السعر وتنفيذ الطلب.", "قد نستخدم أدوات تحليل لقياس زيارات الموقع بشكل إجمالي دون تحديد هويتك.", "لطلب حذف بياناتك أو الاستفسار عنها تواصل معنا على الرقم المذكور في الموقع."],
    en: ["This website does not collect personal data through forms. When you contact us on WhatsApp or by phone, we use your details only to answer your request, prepare a quotation and fulfil the order.", "We may use analytics tools to measure site visits in aggregate, without identifying you.", "To ask about or delete your data, contact us on the number shown on this site."],
  },
};

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, path: "privacy-policy", title: T.title[locale], description: T.body[locale][0], noindex: true });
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
