import Link from "next/link";
import { CATEGORY_LABEL, type SpeciesEntry } from "@/content/species";
import { href, type Locale } from "@/lib/i18n";
import { Silhouette } from "./icons/Silhouette";
import { AddToList } from "./request/AddToList";

export type Species = SpeciesEntry;

export function SpeciesCard({ sp, locale, i = 0, Hn = "p" }: { sp: SpeciesEntry; locale: Locale; i?: number; Hn?: "p" | "h2" | "h3" }) {
  const name = locale === "ar" ? sp.ar : sp.en;
  return (
    <li id={sp.slug} className="group relative flex scroll-mt-28 flex-col rounded-media border border-forest-700/10 bg-white p-4 transition-shadow hover:shadow-raise" data-reveal style={{ ["--i" as string]: i % 5 }}>
      <span className="tag self-start text-xs">{CATEGORY_LABEL[sp.category][locale]}</span>
      <Silhouette form={sp.form} flower={sp.flower} className="mx-auto my-3 h-24 w-20 text-sap-500 transition-transform duration-500 group-hover:scale-105" />
      <Hn className="font-display text-base font-semibold">
        <Link href={href(locale, `trees/${sp.slug}`)} className="link-grow after:absolute after:inset-0 after:content-['']">{name}</Link>
      </Hn>
      <p className="min-h-[1.25rem] text-xs italic text-bark-500" dir="ltr" lang={sp.botanical ? "la" : "ar"}>{sp.botanical ?? (locale === "ar" ? "" : sp.ar)}</p>
      <AddToList id={sp.slug} name={name} locale={locale} className="relative z-10 mt-4 w-full justify-center" />
    </li>
  );
}
