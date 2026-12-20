"use client";
import { useEffect, useRef, useState } from "react";
import { IconClose, IconList, IconMinus, IconWhatsApp } from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { composeWhatsApp } from "@/lib/whatsapp";
import { useRequestList } from "./RequestList";

const T = {
  ar: { title: "قائمة الطلب", empty: "القائمة فارغة. أضف الأصناف من صفحة الأشجار أو الرئيسية، ثم أرسلها كطلب واحد.", qty: "الكمية", size: "المقاس (ارتفاع / حوض)", city: "موقع المشروع", date: "الموعد المطلوب", send: "أرسل القائمة على واتساب", clear: "مسح القائمة", remove: "حذف", close: "إغلاق", hint: "تُحفظ القائمة في متصفحك فقط." },
  en: { title: "Request list", empty: "Your list is empty. Add species from the trees page or the home page, then send them as one request.", qty: "Quantity", size: "Size (height / pot)", city: "Site location", date: "Required date", send: "Send list on WhatsApp", clear: "Clear list", remove: "Remove", close: "Close", hint: "The list is stored in your browser only." },
};

export function RequestDrawer({ locale }: { locale: Locale }) {
  const { items, update, remove, clear, open, setOpen } = useRequestList();
  const ref = useRef<HTMLDialogElement>(null);
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const t = T[locale];

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const href = composeWhatsApp(locale, { lines: items, city, date });
  const field = "w-full rounded-tag border border-forest-700/15 bg-white px-3 py-2 text-sm focus:border-sap-500";

  return (
    <dialog
      ref={ref}
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === ref.current && setOpen(false)}
      aria-labelledby="rl-title"
      className="drawer m-0 ms-auto h-full max-h-none w-full max-w-md bg-sand-50 p-0 text-forest-900 shadow-raise backdrop:bg-forest-900/40 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between border-b border-forest-700/10 px-5 py-4">
          <h2 id="rl-title" className="flex items-center gap-2 text-lg font-bold"><IconList className="h-6 w-6 text-sap-500" /> {t.title} <span className="num text-sm text-bark-500">({items.length})</span></h2>
          <button type="button" onClick={() => setOpen(false)} className="rounded-tag p-2 hover:bg-shoot-100" aria-label={t.close}><IconClose className="h-5 w-5" /></button>
        </header>
        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          {items.length === 0 && <p className="rounded-media bg-white p-5 text-sm text-bark-700">{t.empty}</p>}
          {items.map((it) => (
            <div key={it.id} className="rounded-media border border-forest-700/10 bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold">{it.name}</p>
                <button type="button" onClick={() => remove(it.id)} className="rounded-tag p-1.5 text-bark-500 hover:bg-shoot-100 hover:text-forest-900" aria-label={`${t.remove} ${it.name}`}><IconMinus className="h-4 w-4" /></button>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <label className="text-xs text-bark-500">{t.qty}<input inputMode="numeric" value={it.qty} onChange={(e) => update(it.id, { qty: e.target.value })} className={`${field} num mt-1`} /></label>
                <label className="text-xs text-bark-500">{t.size}<input value={it.size} onChange={(e) => update(it.id, { size: e.target.value })} className={`${field} mt-1`} /></label>
              </div>
            </div>
          ))}
          {items.length > 0 && (
            <div className="grid grid-cols-2 gap-2 pt-2">
              <label className="text-xs text-bark-500">{t.city}<input value={city} onChange={(e) => setCity(e.target.value)} className={`${field} mt-1`} /></label>
              <label className="text-xs text-bark-500">{t.date}<input value={date} onChange={(e) => setDate(e.target.value)} className={`${field} mt-1`} /></label>
            </div>
          )}
        </div>
        <footer className="space-y-2 border-t border-forest-700/10 px-5 py-4">
          {items.length ? (
            <a href={href} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp w-full">
              <IconWhatsApp className="h-5 w-5" /> {t.send}
            </a>
          ) : (
            <button type="button" disabled className="btn-whatsapp w-full cursor-not-allowed opacity-50">
              <IconWhatsApp className="h-5 w-5" /> {t.send}
            </button>
          )}
          <div className="flex items-center justify-between text-xs text-bark-500">
            <span>{t.hint}</span>
            {items.length > 0 && <button type="button" onClick={clear} className="underline hover:text-forest-900">{t.clear}</button>}
          </div>
        </footer>
      </div>
    </dialog>
  );
}
