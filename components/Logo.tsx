import type { Locale } from "@/lib/i18n";

/** Placeholder wordmark until the owner supplies the brand logo. */
export function Logo({ locale }: { locale: Locale }) {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
        <circle cx="16" cy="16" r="15" fill="#1d5e33" />
        <path d="M16 25V13m0 0c0-4 3-6 7-6-0.5 4-3 6-7 6Zm0 4c0-3.5-2.5-5.5-6-5.5.5 3.5 2.5 5.5 6 5.5Z" stroke="#dcefdf" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
      <span className="whitespace-nowrap leading-tight">
        <span className="block text-base font-bold text-leaf-900">{locale === "ar" ? "جلف أوربت جرين" : "Gulf Orbit Green"}</span>
        <span className="block text-[11px] text-leaf-700">{locale === "ar" ? "توريد نباتات وتنسيق حدائق" : "Plant supply & landscaping"}</span>
      </span>
    </span>
  );
}
