import { CtaBand } from "@/components/Cta";
import { Gallery } from "@/components/nursery/Gallery";
import { PhotoGuide } from "@/components/nursery/PhotoGuide";
import { VideoReel } from "@/components/nursery/VideoReel";
import { PageHero } from "@/components/PageHero";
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
  eyebrow: { ar: "صور وفيديو حقيقية", en: "Real photos and video" },
  h1: { ar: "مشتلنا في الرياض", en: "Our nursery in Riyadh" },
  intro: {
    ar: "مشتل جلف أوربت جرين في الرياض هو مصدر الأشجار التي نورّدها للمشاريع. التقطت هذه الصور فيه في ديسمبر 2026، وتظهر فيها صفوف من أشجار الظل والأشجار المزهرة والحمضيات، بعضها في أحواض بلاستيكية وبعضها في أكياس زراعة قماشية، وجميعها على خطوط ري بالتنقيط مع دعامات للساق. عند طلبك نرسل صوراً حديثة للأصناف والمقاسات المختارة لمشروعك قبل التحميل.",
    en: "Gulf Orbit Green's nursery in Riyadh is where the trees we supply to projects come from. These photos were taken there in December 2026. They show rows of shade, flowering and citrus trees, some in plastic containers and some in fabric grow bags, all on drip lines with stem stakes. When you order, we send recent photos of the species and sizes selected for your project before loading.",
  },
  galleryTitle: { ar: "معرض الصور", en: "Photo gallery" },
  videoTitle: { ar: "جولات مصورة", en: "Video walk-throughs" },
  why: { ar: "ما الذي تبحث عنه في صور الأشجار", en: "What to look for in tree photos" },
  whyIntro: { ar: "قبل التحميل نرسل لك صور الأشجار المختارة. اضغط على الأرقام لترى ما يستحق التدقيق في كل صورة.", en: "Before loading we send photos of the selected trees. Tap the numbers to see what is worth checking in each photo." },
};

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, path: "nursery", title: T.title[locale], description: T.desc[locale] });
}

export default async function NurseryPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: UI.nav.nursery[locale], path: "nursery" }]} eyebrow={T.eyebrow[locale]} title={T.h1[locale]} intro={T.intro[locale]} image="shade-trees-rows" imageAlt={GALLERY[0].alt[locale]} />
      <section className="container mt-16" aria-labelledby="gal">
        <h2 id="gal" className="text-display-lg font-bold">{T.galleryTitle[locale]}</h2>
        <div className="mt-8"><Gallery photos={GALLERY} locale={locale} /></div>
      </section>
      <section className="container mt-24" aria-labelledby="vid">
        <h2 id="vid" className="text-display-lg font-bold">{T.videoTitle[locale]}</h2>
        <div className="mt-8"><VideoReel locale={locale} /></div>
      </section>
      <section className="container mt-24" aria-labelledby="guide">
        <h2 id="guide" className="text-display-lg font-bold">{T.why[locale]}</h2>
        <p className="mt-3 max-w-2xl text-bark-700">{T.whyIntro[locale]}</p>
        <div className="mt-10"><PhotoGuide locale={locale} alt={GALLERY[8].alt[locale]} /></div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
