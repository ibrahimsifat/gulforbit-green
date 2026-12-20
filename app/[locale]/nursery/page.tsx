import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/Cta";
import { Img } from "@/components/Img";
import { GALLERY, UI } from "@/content/site";
import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";

// Nursery is ours and in Riyadh (owner, 2026-12-20). Add the map pin and street
// address here when the owner sends them.
const T = {
  title: { ar: "مشتلنا في الرياض: أشجار ظل وحمضيات للمشاريع", en: "Our Nursery in Riyadh: Shade Trees & Citrus" },
  desc: {
    ar: "صور حقيقية من مشتل جلف أوربت جرين في الرياض: أشجار ظل ومزهرة وحمضيات في أحواض وأكياس زراعة على ري بالتنقيط، للتوريد للمشاريع في الرياض وخارجها.",
    en: "Real photos from Gulf Orbit Green's nursery in Riyadh: shade, flowering and citrus trees in containers and grow bags on drip irrigation, supplied to projects.",
  },
  h1: { ar: "مشتلنا في الرياض", en: "Our nursery in Riyadh" },
  intro: {
    ar: "مشتل جلف أوربت جرين في الرياض هو مصدر الأشجار التي نورّدها للمشاريع. التقطت هذه الصور فيه في ديسمبر 2026، وتظهر فيها صفوف من أشجار الظل والأشجار المزهرة والحمضيات، بعضها في أحواض بلاستيكية وبعضها في أكياس زراعة قماشية، وجميعها على خطوط ري بالتنقيط مع دعامات للساق. عند طلبك نرسل صوراً حديثة للأصناف والمقاسات المختارة لمشروعك قبل التحميل.",
    en: "Gulf Orbit Green's nursery in Riyadh is where the trees we supply to projects come from. These photos were taken there in December 2026. They show rows of shade, flowering and citrus trees, some in plastic containers and some in fabric grow bags, all on drip lines with stem stakes. When you order, we send recent photos of the species and sizes selected for your project before loading.",
  },
  why: { ar: "ما الذي تبحث عنه في صور الأشجار", en: "What to look for in tree photos" },
  checks: {
    ar: ["ساق مستقيمة ومدعومة دون جروح أو تشققات", "تاج متوازن وأوراق بلون طبيعي دون اصفرار واسع", "كتلة جذرية متماسكة داخل الحوض أو الكيس", "مقياس طول ظاهر في الصورة عند الحاجة لمطابقة الارتفاع"],
    en: ["A straight, staked stem with no wounds or splits", "A balanced canopy and normal leaf colour without widespread yellowing", "A firm root ball inside the container or bag", "A visible measuring pole when height must be matched"],
  },
};

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, path: "nursery", title: T.title[locale], description: T.desc[locale] });
}

export default async function NurseryPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <div className="container py-10">
      <Breadcrumbs locale={locale} items={[{ name: UI.nav.nursery[locale], path: "nursery" }]} />
      <h1 className="mt-4 text-3xl font-bold text-leaf-900 md:text-4xl">{T.h1[locale]}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-700">{T.intro[locale]}</p>
      <div className="mt-10 columns-2 gap-3 md:columns-3 lg:columns-4">
        {GALLERY.map((g) => (
          <figure key={g.image} className="mb-3 break-inside-avoid">
            <Img name={g.image} alt={g.alt[locale]} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="w-full rounded-xl" />
            <figcaption className="mt-1 text-xs text-gray-500">{g.alt[locale]}</figcaption>
          </figure>
        ))}
      </div>
      <section className="mt-12 max-w-3xl rounded-2xl bg-white p-6 ring-1 ring-leaf-100">
        <h2 className="text-xl font-bold text-leaf-900">{T.why[locale]}</h2>
        <ul className="mt-4 list-disc space-y-2 ps-5 text-gray-700">
          {T.checks[locale].map((c) => <li key={c}>{c}</li>)}
        </ul>
      </section>
      <CtaBand locale={locale} />
    </div>
  );
}
