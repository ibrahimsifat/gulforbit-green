import Link from "next/link";
import { HOME_V1 as H } from "@/content/home";
import { SERVICES } from "@/content/services";
import { UI } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { IconArrow, SERVICE_ICONS } from "./icons";
import { Img } from "./Img";

export const SUPPLY_SLUGS = ["tree-supply", "palm-supply", "plant-supply", "grass", "soil-fertilizer"];

/** Supply services as editorial "nursery rows", install services as dark cards. */
export function ServiceRows({ locale, Hn = "h3" }: { locale: Locale; Hn?: "h2" | "h3" }) {
  const supply = SUPPLY_SLUGS.map((s) => SERVICES.find((x) => x.slug === s)!);
  const install = SERVICES.filter((s) => !SUPPLY_SLUGS.includes(s.slug));
  return (
    <>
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
                  <span className="num text-sm font-semibold text-sap-500">{String(i + 1).padStart(2, "0")}</span>
                  <Icon className="h-7 w-7 text-sap-500" />
                  <Hn className="text-2xl font-bold"><Link href={href(locale, `services/${s.slug}`)} className="link-grow">{s.name[locale]}</Link></Hn>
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
        {install.map((s, i) => <ServiceCard key={s.slug} slug={s.slug} locale={locale} i={i} Hn={Hn} />)}
      </div>
    </>
  );
}

/** Dark service card (install services, related-services rails). */
export function ServiceCard({ slug, locale, i = 0, Hn = "h3" }: { slug: string; locale: Locale; i?: number; Hn?: "h2" | "h3" }) {
  const s = SERVICES.find((x) => x.slug === slug)!;
  const Icon = SERVICE_ICONS[s.icon];
  return (
    <Link href={href(locale, `services/${s.slug}`)} className="group relative w-[82%] shrink-0 snap-start overflow-hidden rounded-media bg-forest-900 p-7 text-white md:w-auto" data-reveal style={{ ["--i" as string]: i }}>
      <div className="bg-veins-light absolute inset-0 opacity-60" aria-hidden />
      <Icon className="relative h-12 w-12 text-leaf-300 transition-transform duration-300 group-hover:-translate-y-1" />
      <Hn className="relative mt-6 text-xl font-bold">{s.name[locale]}</Hn>
      <p className="relative mt-2 line-clamp-3 text-sm text-leaf-100/85">{s.answer[locale]}</p>
      <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-300">{UI.learnMore[locale]} <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" /></span>
    </Link>
  );
}
