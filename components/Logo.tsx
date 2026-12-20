import type { Locale } from "@/lib/i18n";

/**
 * Owner's logo (received 2026-12-20). Files are built from brand/source/ by
 * scripts/make-brand-assets.mjs. On dark backgrounds the navy ink turns white.
 */
export function LogoMark({ className = "h-10 w-10", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={tone === "dark" ? "/brand/mark-144.webp" : "/brand/mark-light-144.webp"}
      width={144}
      height={144}
      alt=""
      decoding="async"
      className={`shrink-0 object-contain ${className}`}
    />
  );
}

export function Logo({ locale, tone = "dark" }: { locale: Locale; tone?: "dark" | "light" }) {
  const main = tone === "dark" ? "text-navy" : "text-white";
  const accent = tone === "dark" ? "text-forest-700" : "text-leaf-300";
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark tone={tone} />
      <span className="whitespace-nowrap leading-tight">
        <span className={`block font-display text-[17px] font-bold ${main}`}>
          {locale === "ar" ? <>جلف أوربت <span className={accent}>جرين</span></> : <>Gulf Orbit <span className={accent}>Green</span></>}
        </span>
        <span className={`block text-[11px] font-medium ${accent}`}>{locale === "ar" ? "توريد الأشجار وتنسيق الحدائق" : "Trees, planting & landscaping"}</span>
      </span>
    </span>
  );
}
