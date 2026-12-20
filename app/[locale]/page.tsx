import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/Cta";
import { FaqList, faqSchema } from "@/components/Faq";
import { ServiceIcon } from "@/components/Icon";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SERVICES } from "@/content/services";
import { GALLERY, HOME, HOME_FAQS, PROCESS, UI } from "@/content/site";
import { href } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";
import { entityGraph } from "@/lib/seo/entity";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, title: HOME.metaTitle[locale], description: HOME.metaDescription[locale] });
}

export default async function HomePage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  return (
    <>
      <JsonLd data={entityGraph(locale)} />
      <JsonLd data={faqSchema(HOME_FAQS, locale)} />

      <section className="bg-gradient-to-b from-leaf-50 to-sand-50">
        <div className="container grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-sm font-semibold text-leaf-700">{HOME.eyebrow[locale]}</p>
            <h1 className="mt-2 text-3xl font-bold leading-snug text-leaf-900 md:text-5xl md:leading-tight">{HOME.h1[locale]}</h1>
            <p className="mt-5 text-lg leading-relaxed text-gray-700">{HOME.answer[locale]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <WhatsAppButton message={HOME.waMessage[locale]} label={UI.whatsappCta[locale]} />
              <Link href={href(locale, "services")} className="inline-flex items-center gap-2 rounded-lg border border-leaf-200 bg-white px-5 py-3 font-semibold text-leaf-800 hover:bg-leaf-50">
                {UI.nav.services[locale]} <Arrow className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Img name="nursery-row-shade-trees" alt={GALLERY[0].alt[locale]} priority sizes="(min-width: 768px) 25vw, 50vw" className="aspect-[3/4] w-full rounded-2xl" />
            <Img name="citrus-in-fruit" alt={GALLERY[2].alt[locale]} sizes="(min-width: 768px) 25vw, 50vw" className="mt-8 aspect-[3/4] w-full rounded-2xl" />
          </div>
        </div>
      </section>

      <section className="container mt-12" aria-labelledby="services-title">
        <h2 id="services-title" className="text-2xl font-bold text-leaf-900 md:text-3xl">{HOME.servicesTitle[locale]}</h2>
        <p className="mt-3 max-w-3xl text-gray-700">{HOME.servicesIntro[locale]}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={href(locale, `services/${s.slug}`)} className="group rounded-2xl border border-leaf-100 bg-white p-6 transition hover:border-leaf-500 hover:shadow-md">
              <span className="inline-flex rounded-xl bg-leaf-50 p-3 text-leaf-700"><ServiceIcon name={s.icon} /></span>
              <h3 className="mt-4 text-lg font-bold text-leaf-900">{s.name[locale]}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-600">{s.answer[locale]}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-leaf-700 group-hover:underline">
                {UI.learnMore[locale]} <Arrow className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container mt-16" aria-labelledby="proof-title">
        <h2 id="proof-title" className="text-2xl font-bold text-leaf-900 md:text-3xl">{HOME.proofTitle[locale]}</h2>
        <p className="mt-3 max-w-3xl text-gray-700">{HOME.proofIntro[locale]}</p>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {GALLERY.slice(1, 9).map((g) => (
            <Img key={g.image} name={g.image} alt={g.alt[locale]} sizes="(min-width: 768px) 25vw, 50vw" className="aspect-[3/4] w-full rounded-xl" />
          ))}
        </div>
        <Link href={href(locale, "nursery")} className="mt-6 inline-flex items-center gap-1 font-semibold text-leaf-700 hover:underline">
          {UI.nav.nursery[locale]} <Arrow className="h-4 w-4" aria-hidden />
        </Link>
      </section>

      <section className="container mt-16" aria-labelledby="why-title">
        <h2 id="why-title" className="text-2xl font-bold text-leaf-900 md:text-3xl">{HOME.whyTitle[locale]}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {HOME.why.map((w) => (
            <div key={w.h.en} className="rounded-2xl border border-leaf-100 bg-white p-6">
              <h3 className="font-bold text-leaf-900">{w.h[locale]}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{w.p[locale]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mt-16" aria-labelledby="process-title">
        <h2 id="process-title" className="text-2xl font-bold text-leaf-900 md:text-3xl">{UI.processTitle[locale]}</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-4">
          {PROCESS.map((step, i) => (
            <li key={step.h.en} className="rounded-2xl bg-white p-6 ring-1 ring-leaf-100">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf-700 font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 font-bold text-leaf-900">{step.h[locale]}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.p[locale]}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container mt-16 max-w-4xl" aria-labelledby="faq-title">
        <h2 id="faq-title" className="mb-6 text-2xl font-bold text-leaf-900 md:text-3xl">{UI.faqTitle[locale]}</h2>
        <FaqList faqs={HOME_FAQS} locale={locale} />
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
