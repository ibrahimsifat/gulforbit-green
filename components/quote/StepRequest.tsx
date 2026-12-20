"use client";
import { useState } from "react";
import { IconArrow, IconCheck, IconMinus, IconPlus, IconWhatsApp, SERVICE_ICONS } from "@/components/icons";
import { useRequestList } from "@/components/request/RequestList";
import { SERVICES } from "@/content/services";
import type { Locale } from "@/lib/i18n";
import { composeWhatsApp, type RequestLine } from "@/lib/whatsapp";

const T = {
  ar: {
    steps: ["الخدمة", "الأصناف", "الموقع", "الموعد", "بياناتك"],
    q: ["ما الخدمة التي تحتاجها؟", "ما الأصناف والكميات؟", "أين المشروع؟", "متى تحتاج التوريد؟", "لمن نرسل عرض السعر؟"],
    pick: "يمكنك اختيار أكثر من خدمة.",
    item: "الصنف أو البند", qty: "الكمية", size: "المقاس", addLine: "أضف سطراً", fromList: "استيراد من قائمة الطلب",
    city: "المدينة", cities: ["الرياض", "الخرج", "مدينة أخرى"], district: "الحي أو رابط الموقع",
    date: "التاريخ أو الفترة", phased: "التوريد على دفعات", notes: "ملاحظات أو مواصفات خاصة",
    company: "اسم الشركة", person: "اسم المسؤول",
    back: "السابق", next: "التالي", send: "أرسل الطلب على واتساب", step: "الخطوة", of: "من", review: "ملخص طلبك",
  },
  en: {
    steps: ["Service", "Items", "Site", "Date", "You"],
    q: ["Which service do you need?", "Which species and quantities?", "Where is the project?", "When do you need delivery?", "Who should we send the quote to?"],
    pick: "You can pick more than one.",
    item: "Species or item", qty: "Qty", size: "Size", addLine: "Add a line", fromList: "Import from request list",
    city: "City", cities: ["Riyadh", "Al-Kharj", "Another city"], district: "District or map link",
    date: "Date or period", phased: "Phased delivery", notes: "Notes or special specifications",
    company: "Company name", person: "Contact person",
    back: "Back", next: "Next", send: "Send request on WhatsApp", step: "Step", of: "of", review: "Your request",
  },
};

export function StepRequest({ locale }: { locale: Locale }) {
  const t = T[locale];
  const { items } = useRequestList();
  const [step, setStep] = useState(0);
  const [services, setServices] = useState<string[]>([]);
  const [lines, setLines] = useState<RequestLine[]>([{ name: "", qty: "", size: "" }]);
  const [city, setCity] = useState(t.cities[0]);
  const [district, setDistrict] = useState("");
  const [date, setDate] = useState("");
  const [phased, setPhased] = useState(false);
  const [notes, setNotes] = useState("");
  const [company, setCompany] = useState("");
  const [person, setPerson] = useState("");

  const last = t.steps.length - 1;
  const field = "mt-1 h-12 w-full rounded-tag border border-forest-700/15 bg-sand-50 px-3 text-[15px] focus:border-sap-500 focus:bg-white";
  const label = "block text-xs font-semibold text-bark-500";
  const allNotes = [phased && t.phased, notes, company && `${t.company}: ${company}`, person && `${t.person}: ${person}`].filter(Boolean).join(" — ");
  const href = composeWhatsApp(locale, { service: services.join("، "), lines, city: [city, district].filter(Boolean).join(" — "), date, notes: allNotes });
  const setLine = (n: number, patch: Partial<RequestLine>) => setLines((ls) => ls.map((l, k) => (k === n ? { ...l, ...patch } : l)));

  return (
    <div className="rounded-media bg-white p-5 shadow-raise ring-1 ring-forest-700/5 md:p-8">
      {/* Progress */}
      <div className="flex items-center justify-between text-xs font-semibold text-bark-500">
        <span>{t.step} <span className="num">{step + 1}</span> {t.of} <span className="num">{t.steps.length}</span></span>
        <span className="text-sap-600">{t.steps[step]}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-shoot-100" role="progressbar" aria-label={`${t.step} ${step + 1} ${t.of} ${t.steps.length}`} aria-valuemin={1} aria-valuemax={t.steps.length} aria-valuenow={step + 1}>
        <div className="h-full rounded-full bg-sap-500 transition-[width] duration-500 ease-grow" style={{ width: `${((step + 1) / t.steps.length) * 100}%` }} />
      </div>
      <ol className="mt-4 hidden gap-2 sm:flex">
        {t.steps.map((s, n) => (
          <li key={s}>
            <button type="button" onClick={() => setStep(n)} className={`rounded-full px-3 py-1 text-xs font-semibold ${n === step ? "bg-forest-900 text-white" : n < step ? "bg-shoot-200 text-forest-800" : "bg-sand-100 text-bark-500"}`}>{s}</button>
          </li>
        ))}
      </ol>

      <h2 className="mt-6 text-2xl font-bold" aria-live="polite">{t.q[step]}</h2>

      <div key={step} className="rise mt-5">
        {step === 0 && (
          <>
            <p className="text-sm text-bark-500">{t.pick}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((s) => {
                const name = s.name[locale];
                const on = services.includes(name);
                const Icon = SERVICE_ICONS[s.icon];
                return (
                  <button key={s.slug} type="button" role="checkbox" aria-checked={on} onClick={() => setServices((v) => (on ? v.filter((x) => x !== name) : [...v, name]))} className={`flex items-center gap-3 rounded-media border p-4 text-start transition-colors ${on ? "border-sap-500 bg-shoot-100" : "border-forest-700/10 hover:border-sap-500/50"}`}>
                    <Icon className="h-8 w-8 shrink-0 text-sap-500" />
                    <span className="flex-1 font-semibold">{name}</span>
                    <span className={`grid h-6 w-6 place-items-center rounded-tag border-2 ${on ? "border-sap-500 bg-sap-500 text-white" : "border-forest-700/20 text-transparent"}`}><IconCheck className="h-4 w-4" /></span>
                  </button>
                );
              })}
            </div>
          </>
        )}
        {step === 1 && (
          <div className="space-y-3">
            {lines.map((l, n) => (
              <div key={n} className="grid grid-cols-[1fr_80px_1fr_auto] items-end gap-2">
                <label className={label}>{t.item}<input value={l.name} onChange={(e) => setLine(n, { name: e.target.value })} className={field} /></label>
                <label className={label}>{t.qty}<input value={l.qty} onChange={(e) => setLine(n, { qty: e.target.value })} inputMode="numeric" className={`${field} num`} /></label>
                <label className={label}>{t.size}<input value={l.size} onChange={(e) => setLine(n, { size: e.target.value })} className={field} /></label>
                <button type="button" onClick={() => setLines((ls) => (ls.length > 1 ? ls.filter((_, k) => k !== n) : ls))} className="mb-1 grid h-10 w-10 place-items-center rounded-tag text-bark-500 hover:bg-shoot-100" aria-label="remove"><IconMinus className="h-4 w-4" /></button>
              </div>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              <button type="button" onClick={() => setLines((ls) => [...ls, { name: "", qty: "", size: "" }])} className="inline-flex items-center gap-1.5 rounded-tag bg-shoot-100 px-3 py-2 text-sm font-semibold text-forest-800 hover:bg-shoot-200"><IconPlus className="h-4 w-4" /> {t.addLine}</button>
              {items.length > 0 && (
                <button type="button" onClick={() => setLines((ls) => [...ls.filter((l) => l.name), ...items.map((i) => ({ name: i.name, qty: i.qty, size: i.size }))])} className="inline-flex items-center gap-1.5 rounded-tag border border-sap-500 px-3 py-2 text-sm font-semibold text-sap-600 hover:bg-shoot-100">{t.fromList} (<span className="num">{items.length}</span>)</button>
              )}
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="grid gap-3 sm:grid-cols-2">
            <label className={label}>{t.city}<select value={city} onChange={(e) => setCity(e.target.value)} className={field}>{t.cities.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label className={label}>{t.district}<input value={district} onChange={(e) => setDistrict(e.target.value)} className={field} /></label>
          </div>
        )}
        {step === 3 && (
          <div className="space-y-4">
            <label className={label}>{t.date}<input value={date} onChange={(e) => setDate(e.target.value)} className={field} /></label>
            <label className="flex items-center gap-3 text-forest-900"><input type="checkbox" checked={phased} onChange={(e) => setPhased(e.target.checked)} className="h-5 w-5 accent-sap-500" /> {t.phased}</label>
            <label className={label}>{t.notes}<textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className={`${field} h-auto py-2`} /></label>
          </div>
        )}
        {step === 4 && (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={label}>{t.company}<input value={company} onChange={(e) => setCompany(e.target.value)} className={field} autoComplete="organization" /></label>
              <label className={label}>{t.person}<input value={person} onChange={(e) => setPerson(e.target.value)} className={field} autoComplete="name" /></label>
            </div>
            <div className="rounded-media bg-sand-100 p-4">
              <p className="text-xs font-semibold text-bark-500">{t.review}</p>
              <dl className="mt-2 grid gap-1 text-sm">
                {services.length > 0 && <div><dt className="inline font-semibold">{t.steps[0]}: </dt><dd className="inline">{services.join("، ")}</dd></div>}
                {lines.some((l) => l.name) && <div><dt className="inline font-semibold">{t.steps[1]}: </dt><dd className="inline">{lines.filter((l) => l.name).map((l) => [l.name, l.qty].filter(Boolean).join(" × ")).join("، ")}</dd></div>}
                <div><dt className="inline font-semibold">{t.steps[2]}: </dt><dd className="inline">{[city, district].filter(Boolean).join(" — ")}</dd></div>
                {date && <div><dt className="inline font-semibold">{t.steps[3]}: </dt><dd className="inline">{date}</dd></div>}
              </dl>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-forest-700/10 pt-5">
        <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="btn-ghost disabled:invisible">
          <IconArrow className="h-4 w-4 rotate-180" /> {t.back}
        </button>
        {step < last ? (
          <button type="button" onClick={() => setStep((s) => Math.min(last, s + 1))} className="btn-primary">{t.next} <IconArrow className="h-4 w-4" /></button>
        ) : (
          <a href={href} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp"><IconWhatsApp className="h-5 w-5" /> {t.send}</a>
        )}
      </div>
    </div>
  );
}
