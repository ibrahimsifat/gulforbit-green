"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/i18n";
import { cleanPath } from "@/lib/seo/urls";

export function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  const path = cleanPath(usePathname() ?? "");
  const other: Locale = locale === "ar" ? "en" : "ar";
  return (
    <Link href={href(other, path)} hrefLang={other} lang={other} aria-label={label} className="whitespace-nowrap rounded-md px-1.5 py-1 text-sm font-medium text-leaf-800 hover:bg-leaf-50 sm:px-2">
      <span className="max-[399px]:hidden">{label}</span>
      <span className="min-[400px]:hidden">{other === "en" ? "EN" : "ع"}</span>
    </Link>
  );
}
