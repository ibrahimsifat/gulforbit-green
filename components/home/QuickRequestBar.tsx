"use client";
import { useState } from "react";
import { IconWhatsApp } from "@/components/icons";
import { SERVICES } from "@/content/services";
import { AVAILABLE_SPECIES } from "@/content/site";
import { HOME_V1 } from "@/content/home";
import type { Locale } from "@/lib/i18n";
import { composeWhatsApp } from "@/lib/whatsapp";

/** Hero request bar: builds a WhatsApp message from four fields; no backend. */
export function QuickRequestBar({ locale }: { locale: Locale }) {
  const t = HOME_V1.quick;
  const cities = t.cities[locale];
  const [service, setService] = useState(SERVICES[1].name[locale]);
  const [item, setItem] = useState("");
  const [qty, setQty] = useState("");
  const [city, setCity] = useState(cities[0]);
  const href = composeWhatsApp(locale, { service, lines: item ? [{ name: item, qty }] : [], city });

  const label = "block text-xs font-semibold text-bark-500";
  const field = "mt-1 h-12 w-full rounded-tag border border-forest-700/15 bg-sand-50 px-3 text-[15px] text-forest-900 transition-colors focus:border-sap-500 focus:bg-white";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        window.open(href, "_blank", "noopener");
      }}
      className="rounded-media bg-white p-4 shadow-raise ring-1 ring-forest-700/5 md:p-5"
      aria-label={t.title[locale]}
    >
      <p className="mb-3 font-display text-sm font-semibold text-forest-800">{t.title[locale]}</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.3fr_0.7fr_0.9fr_auto] lg:items-end">
        <label className={label}>
          {t.service[locale]}
          <select value={service} onChange={(e) => setService(e.target.value)} className={field}>
            {SERVICES.map((s) => <option key={s.slug}>{s.name[locale]}</option>)}
          </select>
        </label>
        <label className={label}>
          {t.item[locale]}
          <input value={item} onChange={(e) => setItem(e.target.value)} list="species-list" placeholder={t.itemPh[locale]} className={field} />
          <datalist id="species-list">
            {AVAILABLE_SPECIES.map((s) => <option key={s.slug} value={locale === "ar" ? s.ar : s.en} />)}
          </datalist>
        </label>
        <label className={label}>
          {t.qty[locale]}
          <input value={qty} onChange={(e) => setQty(e.target.value)} inputMode="numeric" className={`${field} num`} />
        </label>
        <label className={label}>
          {t.city[locale]}
          <select value={city} onChange={(e) => setCity(e.target.value)} className={field}>
            {cities.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <button type="submit" data-event="whatsapp_click" className="btn-whatsapp h-12 whitespace-nowrap sm:col-span-2 lg:col-span-1">
          <IconWhatsApp className="h-5 w-5" /> {t.send[locale]}
        </button>
      </div>
      <p className="mt-3 text-xs text-bark-500">{t.note[locale]}</p>
    </form>
  );
}
