"use client";
import { useState } from "react";
import { IconCheck, IconWhatsApp, SERVICE_ICONS } from "@/components/icons";
import { useRequestList } from "@/components/request/RequestList";
import { SERVICES } from "@/content/services";
import type { Locale } from "@/lib/i18n";
import { composeWhatsApp } from "@/lib/whatsapp";

const T = {
  ar: {
    services: "ما الذي تحتاجه؟",
    hint: "اختر خدمة أو أكثر",
    city: "أين المشروع؟",
    cities: ["الرياض", "الخرج", "مدينة أخرى"],
    note: "الكمية أو أي تفاصيل (اختياري)",
    fromList: "سيُضاف من قائمة طلبك:",
    send: "أرسل الطلب على واتساب",
    pickFirst: "اختر خدمة واحدة على الأقل",
  },
  en: {
    services: "What do you need?",
    hint: "Pick one or more",
    city: "Where is the project?",
    cities: ["Riyadh", "Al-Kharj", "Another city"],
    note: "Quantity or any details (optional)",
    fromList: "Added from your request list:",
    send: "Send request on WhatsApp",
    pickFirst: "Pick at least one service",
  },
};

/** One-screen request: tap services, tap city, send. Everything else is optional. */
export function QuickRequest({ locale }: { locale: Locale }) {
  const t = T[locale];
  const { items } = useRequestList();
  const [picked, setPicked] = useState<string[]>([]);
  const [city, setCity] = useState(t.cities[0]);
  const [note, setNote] = useState("");

  const toggle = (slug: string) => setPicked((v) => (v.includes(slug) ? v.filter((x) => x !== slug) : [...v, slug]));
  const names = SERVICES.filter((s) => picked.includes(s.slug)).map((s) => s.name[locale]);
  const ready = names.length > 0 || items.length > 0;
  const href = composeWhatsApp(locale, {
    service: names.join("، "),
    lines: items.map((i) => ({ name: i.name, qty: i.qty, size: i.size })),
    city,
    notes: note.trim(),
  });

  return (
    <div className="rounded-media bg-white p-5 shadow-raise ring-1 ring-forest-700/5 md:p-8">
      <fieldset>
        <legend className="flex w-full items-baseline justify-between gap-3">
          <span className="text-xl font-bold">{t.services}</span>
          <span className="text-sm text-bark-500">{t.hint}</span>
        </legend>
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {SERVICES.map((s) => {
            const on = picked.includes(s.slug);
            const Icon = SERVICE_ICONS[s.icon];
            return (
              <button
                key={s.slug}
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => toggle(s.slug)}
                className={`relative flex min-h-[64px] items-center gap-2.5 rounded-media border p-3 text-start text-sm font-semibold leading-snug transition-colors ${on ? "border-sap-500 bg-shoot-100 text-forest-900" : "border-forest-700/10 text-forest-800 hover:border-sap-500/50"}`}
              >
                <Icon className="h-7 w-7 shrink-0 text-sap-500" />
                <span className="flex-1">{s.name[locale]}</span>
                {on && <IconCheck className="absolute end-2 top-2 h-4 w-4 text-sap-600" />}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="text-xl font-bold">{t.city}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {t.cities.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={city === c}
              onClick={() => setCity(c)}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${city === c ? "border-forest-900 bg-forest-900 text-white" : "border-forest-700/15 text-forest-800 hover:border-sap-500"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="mt-7 block text-sm font-semibold text-bark-500">
        {t.note}
        <input value={note} onChange={(e) => setNote(e.target.value)} className="mt-2 h-12 w-full rounded-tag border border-forest-700/15 bg-sand-50 px-3 text-[15px] text-forest-900 focus:border-sap-500 focus:bg-white" />
      </label>

      {items.length > 0 && (
        <p className="mt-4 rounded-tag bg-sand-100 px-3 py-2 text-sm text-bark-700">
          {t.fromList} {items.map((i) => i.name).join("، ")}
        </p>
      )}

      {ready ? (
        <a href={href} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp mt-7 w-full min-h-[56px] text-base">
          <IconWhatsApp className="h-6 w-6" /> {t.send}
        </a>
      ) : (
        <button type="button" disabled className="btn-whatsapp mt-7 w-full min-h-[56px] cursor-not-allowed text-base opacity-60">
          <IconWhatsApp className="h-6 w-6" /> {t.pickFirst}
        </button>
      )}
    </div>
  );
}
