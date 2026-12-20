"use client";
import { createContext, useContext, useMemo, useState } from "react";
import { IconCheck, IconPhone, IconWhatsApp } from "@/components/icons";
import { COMPANY, telHref } from "@/config/company";
import type { Locale } from "@/lib/i18n";
import { composeWhatsApp } from "@/lib/whatsapp";

/**
 * Service page request kit: the tick-box spec sheet and the sticky request
 * panel share one state, so ticked items and panel fields end up in the same
 * WhatsApp message (DESIGN-PLAN §5, service template).
 */
type Kit = {
  ticked: string[];
  toggle: (s: string) => void;
  qty: string; setQty: (v: string) => void;
  city: string; setCity: (v: string) => void;
  date: string; setDate: (v: string) => void;
  href: string;
};
const KitCtx = createContext<Kit | null>(null);
const useKit = () => {
  const k = useContext(KitCtx);
  if (!k) throw new Error("ServiceRequestKit missing");
  return k;
};

export function ServiceRequestProvider({ service, locale, children }: { service: string; locale: Locale; children: React.ReactNode }) {
  const [ticked, setTicked] = useState<string[]>([]);
  const [qty, setQty] = useState("");
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const href = composeWhatsApp(locale, { service, lines: qty ? [{ name: service, qty }] : [], city, date, checklist: ticked });
  const value = useMemo<Kit>(
    () => ({ ticked, toggle: (s) => setTicked((t) => (t.includes(s) ? t.filter((x) => x !== s) : [...t, s])), qty, setQty, city, setCity, date, setDate, href }),
    [ticked, qty, city, date, href],
  );
  return <KitCtx.Provider value={value}>{children}</KitCtx.Provider>;
}

const T = {
  ar: { hint: "علّم ما ستُرسله، ويُضاف إلى رسالة واتساب تلقائياً.", panel: "اطلب هذه الخدمة", qty: "الكمية التقريبية", city: "موقع المشروع", date: "الموعد المطلوب", send: "أرسل الطلب على واتساب", call: "أو اتصل", ticked: "بند محدد" },
  en: { hint: "Tick what you'll send; it's added to the WhatsApp message automatically.", panel: "Request this service", qty: "Approximate quantity", city: "Site location", date: "Required date", send: "Send request on WhatsApp", call: "or call", ticked: "items ticked" },
};

export function SpecChecklist({ items, locale }: { items: string[]; locale: Locale }) {
  const { ticked, toggle } = useKit();
  return (
    <>
      <p className="mt-2 text-sm text-bark-500">{T[locale].hint}</p>
      <ul className="mt-6 grid gap-3 md:grid-cols-2">
        {items.map((item, i) => {
          const on = ticked.includes(item);
          return (
            <li key={item}>
              <button
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => toggle(item)}
                className={`flex w-full items-start gap-3 rounded-media border p-4 text-start transition-colors ${on ? "border-sap-500 bg-white" : "border-forest-700/10 bg-white/70 hover:border-sap-500/50"}`}
              >
                <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-tag border-2 transition-colors ${on ? "border-sap-500 bg-sap-500 text-white" : "border-forest-700/25 text-transparent"}`}>
                  <IconCheck className="h-4 w-4" />
                </span>
                <span className="text-forest-900">
                  <span className="num me-1.5 text-sm text-sap-600">{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function RequestPanel({ locale, service }: { locale: Locale; service: string }) {
  const { qty, setQty, city, setCity, date, setDate, href, ticked } = useKit();
  const t = T[locale];
  const field = "mt-1 h-11 w-full rounded-tag border border-forest-700/15 bg-sand-50 px-3 text-sm focus:border-sap-500 focus:bg-white";
  return (
    <div className="rounded-media bg-white p-5 shadow-raise ring-1 ring-forest-700/5">
      <p className="font-display text-lg font-semibold">{t.panel}</p>
      <p className="mt-1 text-sm text-sap-600">{service}</p>
      <div className="mt-4 space-y-3">
        <label className="block text-xs font-semibold text-bark-500">{t.qty}<input value={qty} onChange={(e) => setQty(e.target.value)} className={`${field} num`} /></label>
        <label className="block text-xs font-semibold text-bark-500">{t.city}<input value={city} onChange={(e) => setCity(e.target.value)} className={field} /></label>
        <label className="block text-xs font-semibold text-bark-500">{t.date}<input value={date} onChange={(e) => setDate(e.target.value)} className={field} /></label>
      </div>
      {ticked.length > 0 && <p className="mt-3 text-xs text-sap-600"><span className="num">{ticked.length}</span> {t.ticked}</p>}
      <a href={href} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp mt-4 w-full"><IconWhatsApp className="h-5 w-5" /> {t.send}</a>
      <a href={telHref} data-event="phone_click" className="mt-3 flex items-center justify-center gap-1.5 text-sm text-bark-500 hover:text-forest-900">
        {t.call} <IconPhone className="h-4 w-4 text-sap-500" /> <span className="num" dir="ltr">{locale === "ar" ? COMPANY.phoneLocal : COMPANY.phone}</span>
      </a>
    </div>
  );
}
