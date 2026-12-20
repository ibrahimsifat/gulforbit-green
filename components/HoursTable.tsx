"use client";
import { useEffect, useState } from "react";
import { COMPANY } from "@/config/company";
import type { Locale } from "@/lib/i18n";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

/** Weekly hours with today's row highlighted in Riyadh time (UTC+3). */
export function HoursTable({ locale }: { locale: Locale }) {
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- needs the visitor's clock, so after mount
    setToday(new Date(Date.now() + 3 * 3600_000).getUTCDay());
  }, []);
  const open = COMPANY.openingHours.days as readonly string[];
  return (
    <table className="w-full text-sm">
      <tbody className="divide-y divide-forest-700/10">
        {DAYS.map((d, i) => {
          const isOpen = open.includes(d);
          const isToday = today === i;
          return (
            <tr key={d} className={isToday ? "bg-shoot-100 font-semibold" : ""} aria-current={isToday ? "date" : undefined}>
              <th scope="row" className="px-3 py-2.5 text-start font-medium">{locale === "ar" ? AR[i] : d}{isToday && <span className="ms-2 text-xs text-sap-600">{locale === "ar" ? "اليوم" : "today"}</span>}</th>
              <td className="num px-3 py-2.5 text-end" dir="ltr">{isOpen ? `${COMPANY.openingHours.opens} – ${COMPANY.openingHours.closes}` : locale === "ar" ? "مغلق · يمكنك إرسال واتساب" : "Closed · you can still send a WhatsApp"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
