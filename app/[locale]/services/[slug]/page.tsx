import Link from "next/link";
import { notFound } from "next/navigation";
import { IconCheck as Check } from "@/components/icons";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/Cta";
import { FaqList, faqSchema } from "@/components/Faq";
import { ServiceIcon } from "@/components/Icon";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SERVICES, serviceBySlug } from "@/content/services";
import { PROCESS, UI } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { isLocale, createPageMetadata, getCanonicalUrl, SEO_CONFIG } from "@/lib/seo";
import { orgRef } from "@/lib/seo/entity";

type Params = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return SEO_CONFIG.locales.flatMap((locale) => SERVICES.map((s) => ({ locale, slug: s.slug })));
}

async function load(params: Params["params"]) {
  const { locale, slug } = await params;
  const service = serviceBySlug(slug);
  if (!isLocale(locale) || !service) notFound();
  return { locale: locale as Locale, service };
}

export async function generateMetadata({ params }: Params) {
  const { locale, service } = await load(params);
  return createPageMetadata({ locale, path: `services/${service.slug}`, title: service.metaTitle[locale], description: service.metaDescription[locale], image: `/images/nursery/${service.image}-960.webp` });
}

export default async function ServicePage({ params }: Params) {
  const { locale, service: s } = await load(params);
  const related = s.related.map(serviceBySlug).filter((x) => x !== undefined);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name[locale],
    serviceType: s.name.en,
    description: s.answer[locale],
    url: getCanonicalUrl(locale, `services/${s.slug}`),
    provider: orgRef(locale),
    areaServed: [{ "@type": "City", name: locale === "ar" ? "الرياض" : "Riyadh" }, { "@type": "Country", name: locale === "ar" ? "المملكة العربية السعودية" : "Saudi Arabia" }],
    audience: { "@type": "BusinessAudience", name: locale === "ar" ? "الشركات والمقاولون" : "Businesses and contractors" },
  };
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema(s.faqs, locale)} />
      <div className="container py-10">
        <Breadcrumbs locale={locale} items={[{ name: UI.nav.services[locale], path: "services" }, { name: s.name[locale], path: `services/${s.slug}` }]} />
        <div className="mt-6 grid items-start gap-10 md:grid-cols-[1fr_340px]">
          <div>
            <span className="inline-flex rounded-xl bg-leaf-100 p-3 text-leaf-800"><ServiceIcon name={s.icon} /></span>
            <h1 className="mt-4 text-3xl font-bold leading-snug text-leaf-900 md:text-4xl">{s.h1[locale]}</h1>
            <p className="mt-5 text-lg leading-relaxed text-gray-700">{s.answer[locale]}</p>
            <WhatsAppButton message={s.waMessage[locale]} label={UI.whatsappCta[locale]} className="mt-6" />
          </div>
          <Img name={s.image} alt={s.name[locale]} priority sizes="340px" className="aspect-[3/4] w-full rounded-2xl" />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-leaf-100 bg-white p-6">
            <h2 className="text-xl font-bold text-leaf-900">{UI.includes[locale]}</h2>
            <ul className="mt-4 space-y-2">
              {s.includes[locale].map((item) => (
                <li key={item} className="flex gap-2 text-gray-700"><Check className="mt-1 h-4 w-4 shrink-0 text-leaf-600" aria-hidden />{item}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-leaf-100 bg-white p-6">
            <h2 className="text-xl font-bold text-leaf-900">{UI.forWhom[locale]}</h2>
            <ul className="mt-4 space-y-2">
              {s.forWhom[locale].map((item) => (
                <li key={item} className="flex gap-2 text-gray-700"><Check className="mt-1 h-4 w-4 shrink-0 text-leaf-600" aria-hidden />{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="prose-copy mt-12 max-w-3xl space-y-10">
          {s.sections.map((sec) => (
            <section key={sec.h.en}>
              <h2 className="text-2xl font-bold text-leaf-900">{sec.h[locale]}</h2>
              <p className="mt-3">{sec.body[locale]}</p>
            </section>
          ))}
        </div>

        <section className="mt-12 rounded-2xl bg-leaf-50 p-6 md:p-8">
          <h2 className="text-2xl font-bold text-leaf-900">{UI.sendUs[locale]}</h2>
          <ol className="mt-4 grid gap-3 md:grid-cols-2">
            {s.sendUs[locale].map((item, i) => (
              <li key={item} className="flex gap-3 rounded-xl bg-white p-4 text-gray-700">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf-700 text-xs font-bold text-white">{i + 1}</span>
                {item}
              </li>
            ))}
          </ol>
          <WhatsAppButton message={s.waMessage[locale]} label={UI.whatsappCta[locale]} className="mt-6" />
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-leaf-900">{UI.processTitle[locale]}</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-4">
            {PROCESS.map((step, i) => (
              <li key={step.h.en} className="rounded-xl bg-white p-5 ring-1 ring-leaf-100">
                <span className="font-bold text-leaf-700">{i + 1}.</span> <span className="font-semibold text-leaf-900">{step.h[locale]}</span>
                <p className="mt-2 text-sm text-gray-600">{step.p[locale]}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12 max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-leaf-900">{UI.faqTitle[locale]}</h2>
          <FaqList faqs={s.faqs} locale={locale} />
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-leaf-900">{UI.related[locale]}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={href(locale, `services/${r.slug}`)} className="flex items-center gap-3 rounded-xl border border-leaf-100 bg-white p-5 hover:border-leaf-500">
                <span className="rounded-lg bg-leaf-50 p-2 text-leaf-700"><ServiceIcon name={r.icon} className="h-5 w-5" /></span>
                <span className="font-semibold text-leaf-900">{r.name[locale]}</span>
              </Link>
            ))}
            <Link href={href(locale, "trees")} className="flex items-center gap-3 rounded-xl border border-leaf-100 bg-white p-5 font-semibold text-leaf-900 hover:border-leaf-500">
              {UI.nav.trees[locale]}
            </Link>
          </div>
        </section>
      </div>
      <CtaBand locale={locale} message={s.waMessage[locale]} />
    </>
  );
}
