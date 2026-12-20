import { HOME_V1 as H } from "@/content/home";
import type { AVAILABLE_SPECIES } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { Silhouette } from "./icons/Silhouette";
import { AddToList } from "./request/AddToList";

export type Species = (typeof AVAILABLE_SPECIES)[number];

export function SpeciesCard({ sp, locale, i = 0, Hn = "p" }: { sp: Species; locale: Locale; i?: number; Hn?: "p" | "h2" | "h3" }) {
  const name = locale === "ar" ? sp.ar : sp.en;
  return (
    <li id={sp.slug} className="group flex scroll-mt-28 flex-col rounded-media border border-forest-700/10 bg-white p-4 transition-shadow hover:shadow-raise" data-reveal style={{ ["--i" as string]: i % 5 }}>
      <span className="tag self-start text-xs">{H.use[sp.use][locale]}</span>
      <Silhouette form={sp.form} flower={sp.flower} className="mx-auto my-3 h-24 w-20 text-sap-500 transition-transform duration-500 group-hover:scale-105" />
      <Hn className="font-display text-base font-semibold">{name}</Hn>
      <p className="min-h-[1.25rem] text-xs italic text-bark-500" dir="ltr" lang={sp.botanical ? "la" : "ar"}>{sp.botanical ?? (locale === "ar" ? "" : sp.ar)}</p>
      <AddToList id={sp.slug} name={name} locale={locale} className="mt-4 w-full justify-center" />
    </li>
  );
}
