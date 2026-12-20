import Link from "next/link";
import { FaqList, faqSchema } from "@/components/Faq";
import { HeroTree } from "@/components/home/HeroTree";
import { CoverageMap } from "@/components/home/CoverageMap";
import { QuickRequestBar } from "@/components/home/QuickRequestBar";
import { DripLine } from "@/components/DripLine";
import {
  IconArrow, IconBoq, IconBuilding, IconCameraLeaf, IconClipboardCheck, IconPin, IconTag, IconTruckTree, IconWhatsApp, SERVICE_ICONS,
} from "@/components/icons";
import { Silhouette } from "@/components/icons/Silhouette";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { AddToList } from "@/components/request/AddToList";
import { HOME_V1 as H } from "@/content/home";
import { SERVICES } from "@/content/services";
import { AVAILABLE_SPECIES, GALLERY, HOME, HOME_FAQS, UI } from "@/content/site";
import { href } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";
import { entityGraph } from "@/lib/seo/entity";
import { composeWhatsApp } from "@/lib/whatsapp";

const TRUST_ICONS = { pin: IconPin, camera: IconCameraLeaf, truck: IconTruckTree, building: IconBuilding } as const;
const FLOW_ICONS = { boq: IconBoq, tag: IconTag, camera: IconCameraLeaf, truck: IconTruckTree, clipboard: IconClipboardCheck } as const;
const SUPPLY = ["tree-supply", "palm-supply", "plant-supply"];

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, title: HOME.metaTitle[locale], description: HOME.metaDescription[locale] });
}

export default async function HomePage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const supply = SUPPLY.map((s) => SERVICES.find((x) => x.slug === s)!);
  const install = SERVICES.filter((s) => !SUPPLY.includes(s.slug));
  const half = Math.ceil(HOME_FAQS.length / 2);

  return (
    <>
      <JsonLd data={entityGraph(locale)} />
      <JsonLd data={faqSchema(HOME_FAQS, locale)} />

      {/* 1 — Hero */}
      <section className="relative isolate overflow-hidden bg-forest-900 text-white">
        <picture>
          <source media="(min-width: 768px)" srcSet="/images/nursery/hero-wide-1200.webp 1200w" sizes="100vw" />
          <img src="/images/nursery/nursery-row-shade-trees-960.webp" srcSet="/images/nursery/nursery-row-shade-trees-480.webp 480w, /images/nursery/nursery-row-shade-trees-960.webp 960w" sizes="100vw" alt={GALLERY[0].alt[locale]} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        </picture>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-900 via-forest-900/70 to-forest-900/25 md:bg-gradient-to-l md:from-forest-900/10 md:via-forest-900/65 md:to-forest-900/95 rtl:md:bg-gradient-to-r" />
        <div className="container grid items-end gap-8 pb-40 pt-24 md:min-h-[640px] md:grid-cols-[1fr_auto] md:pb-48 md:pt-32">
          <div className="max-w-2xl">
            <p className="rise eyebrow text-leaf-300 before:bg-leaf-300">{H.heroEyebrow[locale]}</p>
            <h1 className="mt-4 text-display-xl font-bold">{HOME.h1[locale]}</h1>
            <p className="mt-5 max-w-xl text-lg text-leaf-100/90 md:text-xl">{HOME.answer[locale]}</p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "250ms" }}>
              <Link href={href(locale, "services")} className="btn bg-leaf-300 text-forest-900 hover:bg-leaf-200">{UI.nav.services[locale]} <IconArrow className="h-5 w-5" /></Link>
              <Link href={href(locale, "nursery")} className="btn border border-white/30 text-white hover:bg-white/10">{UI.nav.nursery[locale]}</Link>
            </div>
          </div>
          <HeroTree className="hidden h-72 w-60 md:block" />
        </div>
      </section>

      {/* Quick request bar overlaps the hero edge */}
      <div className="container relative z-10 -mt-28 md:-mt-24">
        <QuickRequestBar locale={locale} />
      </div>

      {/* 2 — Trust strip */}
      <section aria-label={H.heroEyebrow[locale]} className="container mt-14">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-forest-700/10 rtl:lg:divide-x-reverse">
          {H.trust.map((it, i) => {
            const Icon = TRUST_ICONS[it.icon as keyof typeof TRUST_ICONS];
            return (
              <li key={it.t.en} className="flex gap-3 lg:px-6 lg:first:ps-0" data-reveal style={{ ["--i" as string]: i }}>
                <Icon className="h-8 w-8 shrink-0 text-sap-500" />
                <span>
                  <span className="block font-display font-semibold text-forest-900">{it.t[locale]}</span>
                  <span className="mt-0.5 block text-sm text-bark-500">{it.s[locale]}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 3 — Services as nursery rows */}
      <section className="container mt-28" aria-labelledby="svc-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow">{H.servicesEyebrow[locale]}</p>
            <h2 id="svc-title" className="mt-3 text-display-lg font-bold">{H.servicesTitle[locale]}</h2>
            <p className="mt-4 text-lg text-bark-700">{H.servicesIntro[locale]}</p>
          </div>
          <Link href={href(locale, "services")} className="link-grow inline-flex items-center gap-1.5 font-semibold text-sap-600">{H.allServices[locale]} <IconArrow className="h-4 w-4" /></Link>
        </div>

        <p className="mt-12 text-sm font-semibold uppercase tracking-wide text-bark-500">{H.supplyLabel[locale]}</p>
        <div className="mt-4 divide-y divide-forest-700/10 border-y border-forest-700/10">
          {supply.map((s, i) => {
            const Icon = SERVICE_ICONS[s.icon];
            return (
              <article key={s.slug} className="group grid items-center gap-6 py-8 md:grid-cols-[220px_1fr_auto] md:gap-10" data-reveal>
                <Link href={href(locale, `services/${s.slug}`)} className="relative block overflow-hidden rounded-media" tabIndex={-1} aria-hidden>
                  <Img name={s.image} alt="" sizes="220px" className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-[1.04]" />
                </Link>
                <div>
                  <div className="flex items-center gap-3">
                    <span className="num text-sm font-semibold text-sap-500">0{i + 1}</span>
                    <Icon className="h-7 w-7 text-sap-500" />
                    <h3 className="text-2xl font-bold"><Link href={href(locale, `services/${s.slug}`)} className="link-grow">{s.name[locale]}</Link></h3>
                  </div>
                  <p className="mt-3 max-w-2xl text-bark-700">{s.answer[locale]}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.includes[locale].slice(0, 3).map((x) => <li key={x} className="tag">{x}</li>)}
                  </ul>
                </div>
                <Link href={href(locale, `services/${s.slug}`)} aria-label={s.name[locale]} className="hidden h-14 w-14 place-items-center rounded-full border border-forest-700/15 text-forest-800 transition-colors group-hover:border-sap-500 group-hover:bg-sap-500 group-hover:text-white md:grid">
                  <IconArrow className="h-5 w-5" />
                </Link>
              </article>
            );
          })}
        </div>

        <p className="mt-12 text-sm font-semibold uppercase tracking-wide text-bark-500">{H.installLabel[locale]}</p>
        <div className="-mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {install.map((s, i) => {
            const Icon = SERVICE_ICONS[s.icon];
            return (
              <Link key={s.slug} href={href(locale, `services/${s.slug}`)} className="group relative w-[82%] shrink-0 snap-start overflow-hidden rounded-media bg-forest-900 p-7 text-white md:w-auto" data-reveal style={{ ["--i" as string]: i }}>
                <div className="bg-veins-light absolute inset-0 opacity-60" aria-hidden />
                <Icon className="relative h-12 w-12 text-leaf-300 transition-transform duration-300 group-hover:-translate-y-1" />
                <h3 className="relative mt-6 text-xl font-bold">{s.name[locale]}</h3>
                <p className="relative mt-2 line-clamp-3 text-sm text-leaf-100/85">{s.answer[locale]}</p>
                <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-300">{UI.learnMore[locale]} <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" /></span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4 — Species in stock */}
      <section className="relative mt-28 bg-shoot-100 py-20" aria-labelledby="sp-title">
        <div className="bg-veins absolute inset-0" aria-hidden />
        <div className="container relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl" data-reveal>
              <p className="eyebrow">{H.speciesEyebrow[locale]}</p>
              <h2 id="sp-title" className="mt-3 text-display-lg font-bold">{H.speciesTitle[locale]}</h2>
              <p className="mt-4 text-bark-700">{H.speciesIntro[locale]}</p>
            </div>
            <Link href={href(locale, "trees")} className="link-grow inline-flex items-center gap-1.5 font-semibold text-sap-600">{H.speciesAll[locale]} <IconArrow className="h-4 w-4" /></Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {AVAILABLE_SPECIES.map((sp, i) => {
              const name = locale === "ar" ? sp.ar : sp.en;
              return (
                <li key={sp.slug} className="group flex flex-col rounded-media border border-forest-700/10 bg-white p-4 transition-shadow hover:shadow-raise" data-reveal style={{ ["--i" as string]: i % 5 }}>
                  <div className="flex items-start justify-between">
                    <span className="tag text-xs">{H.use[sp.use][locale]}</span>
                  </div>
                  <Silhouette form={sp.form} flower={sp.flower} className="mx-auto my-3 h-24 w-20 text-sap-500" />
                  <p className="font-display font-semibold">{name}</p>
                  <p className="min-h-[1.25rem] text-xs italic text-bark-500" dir="ltr" lang="la">{sp.botanical ?? (locale === "ar" ? "" : sp.ar)}</p>
                  <AddToList id={sp.slug} name={name} locale={locale} className="mt-4 w-full justify-center" />
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 5 — Drip-line process */}
      <section className="container mt-28" aria-labelledby="flow-title">
        <div className="max-w-2xl" data-reveal>
          <p className="eyebrow">{H.flowEyebrow[locale]}</p>
          <h2 id="flow-title" className="mt-3 text-display-lg font-bold">{H.flowTitle[locale]}</h2>
        </div>
        <div className="relative mt-12">
          <DripLine className="absolute inset-x-0 top-[34px] hidden lg:block" />
          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {H.flow.map((st, i) => {
              const Icon = FLOW_ICONS[st.icon as keyof typeof FLOW_ICONS];
              return (
                <li key={st.t.en} className="relative flex gap-4 lg:block" data-reveal style={{ ["--i" as string]: i }}>
                  <span className="relative z-10 grid h-[68px] w-[68px] shrink-0 place-items-center rounded-full border-2 border-sap-500 bg-sand-100 text-sap-600">
                    <Icon className="h-8 w-8" />
                    <span className="num absolute -top-1 -end-1 grid h-6 w-6 place-items-center rounded-full bg-forest-900 text-xs font-bold text-white">{i + 1}</span>
                  </span>
                  {i < H.flow.length - 1 && <span className="absolute start-[33px] top-[72px] h-[calc(100%-36px)] border-s-2 border-dotted border-sap-500/60 lg:hidden" aria-hidden />}
                  <div className="lg:mt-5">
                    <h3 className="font-display text-lg font-semibold">{st.t[locale]}</h3>
                    <p className="mt-1.5 text-sm text-bark-700">{st.s[locale]}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 6 — Drifting photo band */}
      <section className="mt-28" aria-labelledby="band-title">
        <div className="container flex flex-wrap items-end justify-between gap-4">
          <h2 id="band-title" className="text-display-lg font-bold" data-reveal>{H.bandTitle[locale]}</h2>
          <Link href={href(locale, "nursery")} className="link-grow inline-flex items-center gap-1.5 font-semibold text-sap-600">{H.bandLink[locale]} <IconArrow className="h-4 w-4" /></Link>
        </div>
        <div className="drift-wrap mt-8 overflow-hidden" tabIndex={0} aria-label={H.bandTitle[locale]}>
          <ul className="drift flex w-max gap-4">
            {[...GALLERY, ...GALLERY].map((g, i) => (
              <li key={`${g.image}-${i}`} aria-hidden={i >= GALLERY.length}>
                <Link href={href(locale, "nursery")} tabIndex={i >= GALLERY.length ? -1 : undefined} className="block">
                  <Img name={g.image} alt={i >= GALLERY.length ? "" : g.alt[locale]} sizes="240px" className="h-80 w-60 rounded-media" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7 — Coverage map */}
      <section className="container mt-28 grid items-center gap-12 lg:grid-cols-2" aria-labelledby="map-title">
        <div data-reveal>
          <p className="eyebrow">{H.mapEyebrow[locale]}</p>
          <h2 id="map-title" className="mt-3 text-display-lg font-bold">{H.mapTitle[locale]}</h2>
          <dl className="mt-8 divide-y divide-forest-700/10 border-y border-forest-700/10">
            {H.mapRows.map((r) => (
              <div key={r.t.en} className="grid gap-1 py-5 sm:grid-cols-[140px_1fr]">
                <dt className="font-display font-semibold text-forest-900">{r.t[locale]}</dt>
                <dd className="text-bark-700">{r.s[locale]}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="overflow-hidden rounded-media" data-reveal style={{ ["--i" as string]: 1 }}>
          <CoverageMap locale={locale} />
        </div>
      </section>

      {/* 8 — FAQ */}
      <section className="container mt-28" aria-labelledby="faq-title">
        <p className="eyebrow">{H.faqEyebrow[locale]}</p>
        <h2 id="faq-title" className="mt-3 text-display-lg font-bold">{UI.faqTitle[locale]}</h2>
        <div className="mt-10 grid gap-x-10 md:grid-cols-2">
          <FaqList faqs={HOME_FAQS.slice(0, half)} locale={locale} />
          <FaqList faqs={HOME_FAQS.slice(half)} locale={locale} />
        </div>
      </section>

      {/* 9 — Closing CTA */}
      <section className="container mt-28">
        <div className="relative overflow-hidden rounded-media bg-forest-900 px-6 py-14 text-white md:px-14">
          <div className="bg-veins-light absolute inset-0" aria-hidden />
          <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow text-leaf-300 before:bg-leaf-300">{H.ctaEyebrow[locale]}</p>
              <h2 className="mt-3 max-w-2xl text-display-lg font-bold">{H.ctaTitle[locale]}</h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <a href={composeWhatsApp(locale, {})} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp"><IconWhatsApp className="h-5 w-5" /> {UI.whatsappCta[locale]}</a>
              <Link href={href(locale, "request-quote")} className="btn border border-white/30 text-white hover:bg-white/10">{H.ctaQuote[locale]}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
