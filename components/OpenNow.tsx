"use client";
import { useEffect, useState } from "react";
import { COMPANY } from "@/config/company";
import type { Locale } from "@/lib/i18n";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** "Open now / closed" from Riyadh time (UTC+3, no DST) and COMPANY.openingHours. */
export function OpenNow({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const tick = () => {
      const now = new Date(Date.now() + 3 * 3600_000);
      const day = DAYS[now.getUTCDay()];
      const mins = now.getUTCHours() * 60 + now.getUTCMinutes();
      const [oh, om] = COMPANY.openingHours.opens.split(":").map(Number);
      const [ch, cm] = COMPANY.openingHours.closes.split(":").map(Number);
      setOpen((COMPANY.openingHours.days as readonly string[]).includes(day) && mins >= oh * 60 + om && mins < ch * 60 + cm);
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  if (open === null) return null;
  const label = open ? (locale === "ar" ? "مفتوح الآن" : "Open now") : locale === "ar" ? "مغلق الآن · راسلنا على واتساب" : "Closed now · message us on WhatsApp";
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${open ? "bg-shoot-200 text-forest-800" : "bg-sand-200 text-bark-700"}`}>
      <span className={`h-2 w-2 rounded-full ${open ? "bg-sap-500" : "bg-clay-400"}`} />
      {label}
    </span>
  );
}
