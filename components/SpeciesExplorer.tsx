"use client";
import { useMemo, useState } from "react";
import { whatsAppHref } from "@/config/company";
import { CATEGORY_LABEL, SPECIES, type Category } from "@/content/species";
import type { Locale } from "@/lib/i18n";
import { composeMessage } from "@/lib/whatsapp";
import { IconCheck, IconWhatsApp } from "./icons";
import { SpeciesCard } from "./SpeciesCard";

type Filter = "all" | Category;
const ORDER: Category[] = ["native", "shade", "flowering", "fruit", "palm", "shrub", "groundcover", "grass"];

const T = {
  ar: { all: "الكل", search: "ابحث بالاسم العربي أو الإنجليزي أو العلمي", none: "لا يوجد صنف بهذا الاسم في القائمة الحالية. اسألنا عنه، فقد يتوفر.", ask: "اسأل عن صنف", results: "صنف" },
  en: { all: "All", search: "Search by Arabic, English or botanical name", none: "No listed species matches. Ask us; it may still be available.", ask: "Ask about a species", results: "species" },
};

/** Normalise Arabic letter variants so "اكاسيا" finds "أكاسيا". */
const norm = (s: string) => s.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[ً-ْ]/g, "").trim();

export function SpeciesExplorer({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const t = T[locale];
  const count = (f: Filter) => (f === "all" ? SPECIES.length : SPECIES.filter((s) => s.category === f).length);
  const list = useMemo(() => {
    const nq = norm(q);
    return SPECIES.filter((s) => (filter === "all" || s.category === filter) && (!nq || [s.ar, s.en, s.botanical ?? ""].some((n) => norm(n).includes(nq))));
  }, [filter, q]);

  return (
    <div>
      <label className="relative block w-full md:max-w-md">
        <span className="sr-only">{t.search}</span>
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-sap-500" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} className="h-12 w-full rounded-full border border-forest-700/15 bg-white pe-4 ps-11 text-sm focus:border-sap-500" />
      </label>
      <div role="radiogroup" aria-label="filter" className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
        {(["all", ...ORDER] as Filter[]).map((f) => {
          const on = filter === f;
          return (
            <button key={f} type="button" role="radio" aria-checked={on} onClick={() => setFilter(f)} className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors ${on ? "border-forest-900 bg-forest-900 text-white" : "border-forest-700/15 bg-white text-forest-800 hover:border-sap-500"}`}>
              {on && <IconCheck className="h-4 w-4 text-leaf-300" />}
              {f === "all" ? t.all : CATEGORY_LABEL[f][locale]} <span className={`num text-xs ${on ? "text-leaf-300" : "text-bark-500"}`}>{count(f)}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-bark-500" aria-live="polite"><span className="num">{list.length}</span> {t.results}</p>
      {list.length ? (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {list.map((sp, i) => <SpeciesCard key={sp.slug} sp={sp} locale={locale} i={i} Hn="h3" />)}
        </ul>
      ) : (
        <div className="mt-4 rounded-media border border-dashed border-forest-700/20 bg-white p-8 text-center">
          <p className="text-bark-700">{t.none}</p>
          <a href={whatsAppHref(composeMessage(locale, { lines: q ? [{ name: q }] : [] }))} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp mt-4"><IconWhatsApp className="h-5 w-5" /> {t.ask}</a>
        </div>
      )}
    </div>
  );
}
