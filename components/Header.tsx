import Link from "next/link";
import { Menu, Phone } from "lucide-react";
import { COMPANY, telHref } from "@/config/company";
import { UI } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { LangSwitch } from "./LangSwitch";
import { Logo } from "./Logo";

const LINKS = [
  ["services", "services"],
  ["trees", "trees"],
  ["nursery", "nursery"],
  ["faq", "faq"],
  ["about", "about"],
  ["contact", "contact"],
] as const;

export function Header({ locale }: { locale: Locale }) {
  return (
    <header className="sticky top-0 z-40 border-b border-leaf-100 bg-white/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href={href(locale)} className="flex items-center gap-2" aria-label={locale === "ar" ? COMPANY.nameAr : COMPANY.name}>
          <Logo locale={locale} />
        </Link>
        <nav className="hidden items-center gap-1 xl:flex" aria-label="main">
          {LINKS.map(([key, path]) => (
            <Link key={key} href={href(locale, path)} className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-leaf-50 hover:text-leaf-800">
              {UI.nav[key][locale]}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch locale={locale} label={UI.otherLang[locale]} />
          <a href={telHref} data-event="phone_click" className="hidden items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 text-sm font-semibold text-leaf-800 hover:bg-leaf-50 sm:inline-flex" dir="ltr">
            <Phone className="h-4 w-4" aria-hidden />
            {locale === "ar" ? COMPANY.phoneLocal : COMPANY.phone}
          </a>
          <Link href={href(locale, "request-quote")} className="hidden whitespace-nowrap rounded-lg bg-leaf-700 px-4 py-2 text-sm font-semibold text-white hover:bg-leaf-800 md:inline-block">
            {UI.nav.quote[locale]}
          </Link>
          <details className="relative xl:hidden">
            <summary className="list-none rounded-md p-2 text-leaf-800 hover:bg-leaf-50" aria-label="menu">
              <Menu className="h-6 w-6" aria-hidden />
            </summary>
            <div className="absolute end-0 mt-2 w-56 rounded-xl border border-leaf-100 bg-white p-2 shadow-lg">
              {LINKS.map(([key, path]) => (
                <Link key={key} href={href(locale, path)} className="block rounded-md px-3 py-2 text-gray-700 hover:bg-leaf-50">
                  {UI.nav[key][locale]}
                </Link>
              ))}
              <Link href={href(locale, "request-quote")} className="mt-1 block rounded-md bg-leaf-700 px-3 py-2 font-semibold text-white">
                {UI.nav.quote[locale]}
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
