"use client";
import { useMemo, useState } from "react";
import type { Faq } from "@/content/services";
import type { Locale } from "@/lib/i18n";
import { FaqList } from "./Faq";

type Group = { id: string; title: string; faqs: Faq[] };
const T = { ar: { ph: "ابحث في الأسئلة… (مثال: الخرج، الصيف، النخيل)", none: "لا توجد نتائج. اسألنا مباشرة على واتساب.", n: "سؤال" }, en: { ph: "Search questions… (e.g. Al-Kharj, summer, palms)", none: "No results. Ask us directly on WhatsApp.", n: "questions" } };
const norm = (s: string) => s.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[ً-ْ]/g, "");

/** Filters every FAQ (question + answer) as you type; groups stay labelled. */
export function FaqSearch({ groups, locale }: { groups: Group[]; locale: Locale }) {
  const [q, setQ] = useState("");
  const t = T[locale];
  const shown = useMemo(() => {
    const nq = norm(q.trim());
    if (!nq) return groups;
    return groups.map((g) => ({ ...g, faqs: g.faqs.filter((f) => norm(`${f.q[locale]} ${f.a[locale]}`).includes(nq)) })).filter((g) => g.faqs.length);
  }, [q, groups, locale]);
  const count = shown.reduce((n, g) => n + g.faqs.length, 0);
  return (
    <>
      <label className="relative block max-w-xl">
        <span className="sr-only">{t.ph}</span>
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-sap-500" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.ph} className="h-14 w-full rounded-full border border-forest-700/15 bg-white pe-5 ps-12 shadow-raise focus:border-sap-500" />
      </label>
      <p className="mt-3 text-sm text-bark-500" aria-live="polite"><span className="num">{count}</span> {t.n}</p>
      {shown.length === 0 && <p className="mt-6 rounded-media bg-white p-6 text-bark-700">{t.none}</p>}
      {shown.map((g) => (
        <section key={g.id} className="mt-10" aria-label={g.title}>
          <h2 className="mb-2 text-2xl font-bold">{g.title}</h2>
          <FaqList faqs={g.faqs} locale={locale} />
        </section>
      ))}
    </>
  );
}
