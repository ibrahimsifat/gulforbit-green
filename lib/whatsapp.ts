import { whatsAppHref } from "@/config/company";
import type { Locale } from "@/lib/i18n";

export type RequestLine = { name: string; qty?: string; size?: string };
export type RequestDraft = { service?: string; lines?: RequestLine[]; city?: string; date?: string; notes?: string; checklist?: string[] };

const L = {
  ar: { hello: "مرحباً جلف أوربت جرين، أطلب عرض سعر.", service: "الخدمة", items: "الأصناف", qty: "الكمية", size: "المقاس", city: "موقع المشروع", date: "الموعد المطلوب", notes: "ملاحظات", included: "مرفق/موضح" },
  en: { hello: "Hello Gulf Orbit Green, I'd like a quotation.", service: "Service", items: "Items", qty: "qty", size: "size", city: "Site location", date: "Required date", notes: "Notes", included: "Included" },
};

/** One place that writes every WhatsApp request, so wording stays consistent. */
export function composeMessage(locale: Locale, d: RequestDraft): string {
  const t = L[locale];
  const out = [t.hello];
  if (d.service) out.push(`${t.service}: ${d.service}`);
  const lines = (d.lines ?? []).filter((l) => l.name.trim());
  if (lines.length) {
    out.push(`${t.items}:`);
    for (const l of lines) {
      const bits = [l.qty && `${t.qty} ${l.qty}`, l.size && `${t.size} ${l.size}`].filter(Boolean).join("، ");
      out.push(`- ${l.name}${bits ? ` (${bits})` : ""}`);
    }
  }
  if (d.city) out.push(`${t.city}: ${d.city}`);
  if (d.date) out.push(`${t.date}: ${d.date}`);
  if (d.checklist?.length) out.push(`${t.included}: ${d.checklist.join("، ")}`);
  if (d.notes) out.push(`${t.notes}: ${d.notes}`);
  return out.join("\n");
}

export const composeWhatsApp = (locale: Locale, d: RequestDraft) => whatsAppHref(composeMessage(locale, d));
