import type { Locale } from "@/lib/i18n";

/** Interim wordmark until the owner's logo arrives (DESIGN-PLAN §10). */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="10" fill="#0E3B2C" />
      <path d="M20 31V17" stroke="#A8D98A" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M20 18c0-5.2 3.6-8.5 9-8.5 0 5.2-3.6 8.5-9 8.5Z" fill="#A8D98A" />
      <path d="M20 22.5c0-4.2-2.9-6.8-7.3-6.8 0 4.2 2.9 6.8 7.3 6.8Z" fill="#3E9B5B" />
      <path d="M12 31h16" stroke="#A8D98A" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" strokeDasharray="0.1 4" />
    </svg>
  );
}

export function Logo({ locale, tone = "dark" }: { locale: Locale; tone?: "dark" | "light" }) {
  const main = tone === "dark" ? "text-forest-900" : "text-white";
  const sub = tone === "dark" ? "text-forest-700" : "text-leaf-300";
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="whitespace-nowrap leading-tight">
        <span className={`block font-display text-[17px] font-bold ${main}`}>{locale === "ar" ? "جلف أوربت جرين" : "Gulf Orbit Green"}</span>
        <span className={`block text-[11px] font-medium ${sub}`}>{locale === "ar" ? "توريد الأشجار وتنسيق الحدائق" : "Trees, planting & landscaping"}</span>
      </span>
    </span>
  );
}
