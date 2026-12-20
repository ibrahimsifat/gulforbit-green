"use client";
import { useState } from "react";
import { Img } from "@/components/Img";
import type { Locale } from "@/lib/i18n";

/**
 * "What to look for in tree photos": hotspots over a real nursery photo
 * (standard-shade-trees). Positions are % of the 3:4 image.
 */
const SPOTS = [
  { x: 48, y: 22, t: { ar: "التاج", en: "Canopy" }, d: { ar: "تاج متوازن وأوراق بلون طبيعي دون اصفرار واسع.", en: "A balanced canopy, normal leaf colour, no widespread yellowing." } },
  { x: 32, y: 58, t: { ar: "الساق", en: "Stem" }, d: { ar: "ساق مستقيمة دون جروح أو تشققات، ومربوطة بدعامة.", en: "A straight stem with no wounds or splits, tied to a stake." } },
  { x: 34, y: 86, t: { ar: "الكتلة الجذرية", en: "Root ball" }, d: { ar: "كتلة جذرية متماسكة داخل الحوض أو الكيس، والتربة غير متشققة.", en: "A firm root ball inside the pot or bag, with no cracked soil." } },
  { x: 88, y: 50, t: { ar: "مقياس الطول", en: "Measuring pole" }, d: { ar: "اطلب مقياس طول ظاهراً في الصورة عند الحاجة لمطابقة الارتفاع.", en: "Ask for a visible measuring pole when height must be matched." } },
];

export function PhotoGuide({ locale, alt }: { locale: Locale; alt: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,420px)_1fr]">
      <div className="relative mx-auto w-full max-w-[420px] overflow-hidden rounded-media">
        <Img name="standard-shade-trees" alt={alt} sizes="420px" className="aspect-[3/4] w-full" />
        {/* Illustrated measuring pole */}
        <svg viewBox="0 0 30 300" className="absolute top-[18%] h-[66%] w-6" aria-hidden style={{ left: "calc(88% - 12px)" }}>
          <rect x="11" y="0" width="8" height="300" rx="2" fill="#F6F1E7" fillOpacity="0.9" />
          {Array.from({ length: 11 }, (_, n) => <rect key={n} x="11" y={n * 28} width={n % 2 ? 4 : 8} height="2.5" fill="#0E3B2C" />)}
        </svg>
        {SPOTS.map((s, n) => {
          const on = active === n;
          return (
            <button
              key={s.t.en}
              type="button"
              onClick={() => setActive(n)}
              aria-pressed={on}
              aria-label={`${n + 1}. ${s.t[locale]}`}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
            >
              <span className={`relative grid h-9 w-9 place-items-center rounded-full border-2 border-white font-bold shadow-raise transition-colors ${on ? "bg-sap-500 text-white" : "bg-white/85 text-forest-900"}`}>
                <span className="num text-sm">{n + 1}</span>
                {on && <span className="absolute inset-0 animate-ping rounded-full border-2 border-white/70 motion-reduce:hidden" />}
              </span>
            </button>
          );
        })}
      </div>
      <ol className="space-y-3">
        {SPOTS.map((s, n) => {
          const on = active === n;
          return (
            <li key={s.t.en}>
              <button type="button" onClick={() => setActive(n)} aria-pressed={on} className={`flex w-full gap-4 rounded-media border p-5 text-start transition-colors ${on ? "border-sap-500 bg-white shadow-raise" : "border-forest-700/10 bg-white/60 hover:border-sap-500/50"}`}>
                <span className={`num grid h-8 w-8 shrink-0 place-items-center rounded-full font-bold ${on ? "bg-sap-500 text-white" : "bg-shoot-200 text-forest-800"}`}>{n + 1}</span>
                <span>
                  <span className="block font-display text-lg font-semibold">{s.t[locale]}</span>
                  <span className="mt-1 block text-bark-700">{s.d[locale]}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
