import Link from "next/link";
import { FaqList, faqSchema } from "@/components/Faq";
import { HeroTree } from "@/components/home/HeroTree";
import { CoverageMap } from "@/components/home/CoverageMap";
import { QuickRequestBar } from "@/components/home/QuickRequestBar";
import { CtaBand } from "@/components/Cta";
import { ProfileDownload } from "@/components/ProfileDownload";
import { IconArrow, IconBuilding, IconCameraLeaf, IconPin, IconTruckTree } from "@/components/icons";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { ServiceRows } from "@/components/ServiceRows";
import { SpeciesCard } from "@/components/SpeciesCard";
import { HOME_V1 as H } from "@/content/home";
import { AVAILABLE_SPECIES, GALLERY, HOME, HOME_FAQS, UI } from "@/content/site";
import { href } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { createPageMetadata } from "@/lib/seo";
import { entityGraph } from "@/lib/seo/entity";

/** Home shows ten, one or two per category; the full list is on /trees. */
const FEATURED = ["neem", "sidr", "ghaf", "olive", "poinciana", "tecoma", "washingtonia", "bougainvillea", "duranta", "paspalum"];
const TRUST_ICONS = { pin: IconPin, camera: IconCameraLeaf, truck: IconTruckTree, building: IconBuilding } as const;

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return createPageMetadata({ locale, title: HOME.metaTitle[locale], description: HOME.metaDescription[locale] });
}

export default async function HomePage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const half = Math.ceil(HOME_FAQS.length / 2);

  return (
    <>
      <JsonLd data={entityGraph(locale)} />
      <JsonLd data={faqSchema(HOME_FAQS, locale)} />

      {/* Hero image preloads: React 19 hoists these to <head>; media picks one per device. */}
      <link rel="preload" as="image" media="(max-width: 767px)" imageSrcSet="/images/nursery/nursery-row-shade-trees-480.webp 480w, /images/nursery/nursery-row-shade-trees-960.webp 960w" imageSizes="100vw" fetchPriority="high" />
      <link rel="preload" as="image" media="(min-width: 768px)" href="/images/nursery/hero-wide-1200.webp" fetchPriority="high" />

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

        <ServiceRows locale={locale} />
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
            <Link href={href(locale, "trees")} className="link-grow inline-flex items-center gap-1.5 font-semibold text-sap-600">{H.speciesAll[locale]} (<span className="num">{AVAILABLE_SPECIES.length}</span>) <IconArrow className="h-4 w-4" /></Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {FEATURED.map((slug, i) => <SpeciesCard key={slug} sp={AVAILABLE_SPECIES.find((x) => x.slug === slug)!} locale={locale} i={i} />)}
          </ul>
        </div>
      </section>

      {/* 5 — Drip-line process */}
      <section className="container mt-28" aria-labelledby="flow-title">
        <div className="max-w-2xl" data-reveal>
          <p className="eyebrow">{H.flowEyebrow[locale]}</p>
          <h2 id="flow-title" className="mt-3 text-display-lg font-bold">{H.flowTitle[locale]}</h2>
        </div>
        <div className="mt-12"><ProcessTimeline locale={locale} /></div>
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
      <ProfileDownload locale={locale} className="mt-28" />
      <CtaBand locale={locale} />
    </>
  );
}
