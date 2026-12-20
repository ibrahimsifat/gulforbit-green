import { notFound } from "next/navigation";
import { CtaBand } from "@/components/Cta";
import { FaqList, faqSchema } from "@/components/Faq";
import { IconCheck, IconWhatsApp, SERVICE_ICONS } from "@/components/icons";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { ServiceCard, SUPPLY_SLUGS } from "@/components/ServiceRows";
import { RequestPanel, ServiceRequestProvider, SpecChecklist } from "@/components/service/ServiceRequestKit";
import { whatsAppHref } from "@/config/company";
import { HOME_V1 as H } from "@/content/home";
import { SERVICES, serviceBySlug } from "@/content/services";
import { UI } from "@/content/site";
import type { Locale } from "@/lib/i18n";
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
  const Icon = SERVICE_ICONS[s.icon];
  const name = s.name[locale];
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: s.name.en,
    description: s.answer[locale],
    url: getCanonicalUrl(locale, `services/${s.slug}`),
    provider: orgRef(locale),
    areaServed: [{ "@type": "City", name: locale === "ar" ? "الرياض" : "Riyadh" }, { "@type": "City", name: locale === "ar" ? "الخرج" : "Al-Kharj" }, { "@type": "Country", name: locale === "ar" ? "المملكة العربية السعودية" : "Saudi Arabia" }],
    audience: { "@type": "BusinessAudience", name: locale === "ar" ? "الشركات والمقاولون" : "Businesses and contractors" },
  };

  return (
    <ServiceRequestProvider service={name} locale={locale}>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema(s.faqs, locale)} />

      <PageHero
        locale={locale}
        crumbs={[{ name: UI.nav.services[locale], path: "services" }, { name, path: `services/${s.slug}` }]}
        eyebrow={SUPPLY_SLUGS.includes(s.slug) ? H.supplyLabel[locale] : H.installLabel[locale]}
        title={s.h1[locale]}
        intro={s.answer[locale]}
        image={s.image}
        imageAlt={name}
      >
        <a href={whatsAppHref(s.waMessage[locale])} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp"><IconWhatsApp className="h-5 w-5" /> {UI.whatsappCta[locale]}</a>
        <a href="#send" className="btn border border-white/30 text-white hover:bg-white/10">{UI.sendUs[locale]}</a>
      </PageHero>

      <div className="container mt-16 grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
        <div className="min-w-0">
          {/* What's included / who it's for */}
          <section aria-labelledby="inc" data-reveal>
            <div className="flex items-center gap-3">
              <Icon className="h-9 w-9 text-sap-500" />
              <h2 id="inc" className="text-display-lg font-bold">{UI.includes[locale]}</h2>
            </div>
            <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {s.includes[locale].map((item) => (
                <li key={item} className="flex gap-3 border-b border-forest-700/10 pb-4 text-forest-900">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-shoot-200 text-sap-600"><IconCheck className="h-4 w-4" /></span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16 rounded-media bg-forest-900 p-7 text-white md:p-9" aria-labelledby="who" data-reveal>
            <h2 id="who" className="text-2xl font-bold">{UI.forWhom[locale]}</h2>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {s.forWhom[locale].map((w) => <li key={w} className="rounded-tag border border-white/15 bg-white/5 px-3.5 py-2 text-sm text-leaf-100">{w}</li>)}
            </ul>
          </section>

          {/* Editorial sections */}
          <div className="mt-16 space-y-14">
            {s.sections.map((sec, i) => (
              <section key={sec.h.en} className="grid gap-4 md:grid-cols-[64px_1fr]" data-reveal>
                <span className="num font-display text-4xl font-bold text-leaf-200">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2 className="text-2xl font-bold">{sec.h[locale]}</h2>
                  <p className="mt-4 text-lg leading-loose text-bark-700">{sec.body[locale]}</p>
                </div>
              </section>
            ))}
          </div>

          {/* Spec checklist */}
          <section id="send" className="relative mt-16 scroll-mt-28 overflow-hidden rounded-media bg-shoot-100 p-6 md:p-9" aria-labelledby="send-title">
            <div className="bg-veins absolute inset-0" aria-hidden />
            <div className="relative">
              <h2 id="send-title" className="text-2xl font-bold">{UI.sendUs[locale]}</h2>
              <SpecChecklist items={s.sendUs[locale]} locale={locale} />
              <div className="mt-6 lg:hidden"><RequestPanel locale={locale} service={name} /></div>
            </div>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            <RequestPanel locale={locale} service={name} />
            <div className="overflow-hidden rounded-media">
              <Img name={s.image === "tall-shade-trees-drip" ? "drip-irrigated-rows" : "trees-in-grow-bags"} alt="" sizes="340px" className="aspect-[4/3] w-full" />
            </div>
          </div>
        </aside>
      </div>

      <section className="container mt-24" aria-labelledby="proc">
        <p className="eyebrow">{H.flowEyebrow[locale]}</p>
        <h2 id="proc" className="mt-3 text-display-lg font-bold">{UI.processTitle[locale]}</h2>
        <div className="mt-12"><ProcessTimeline locale={locale} /></div>
      </section>

      <section className="container mt-24 max-w-4xl" aria-labelledby="faq">
        <h2 id="faq" className="text-display-lg font-bold">{UI.faqTitle[locale]}</h2>
        <div className="mt-8"><FaqList faqs={s.faqs} locale={locale} /></div>
      </section>

      <section className="container mt-24" aria-labelledby="rel">
        <h2 id="rel" className="text-display-lg font-bold">{UI.related[locale]}</h2>
        <div className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {s.related.map((r, i) => <ServiceCard key={r} slug={r} locale={locale} i={i} />)}
        </div>
      </section>

      <CtaBand locale={locale} message={s.waMessage[locale]} />
    </ServiceRequestProvider>
  );
}
