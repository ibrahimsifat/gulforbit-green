import Link from "next/link";
import { COMPANY, mailHref, telHref, whatsAppHref } from "@/config/company";
import { SERVICES } from "@/content/services";
import { HOME, UI } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { Logo } from "./Logo";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-20 bg-leaf-900 pb-24 text-leaf-50 md:pb-8">
      <div className="container grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="inline-block rounded-lg bg-white p-2"><Logo locale={locale} /></div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-leaf-100">{UI.footerTagline[locale]}</p>
          <p className="mt-4 text-sm">
            {UI.mobile[locale]}: <a href={telHref} data-event="phone_click" dir="ltr" className="font-semibold hover:underline">{locale === "ar" ? COMPANY.phoneLocal : COMPANY.phone}</a>
          </p>
          <p className="mt-1 text-sm">
            {locale === "ar" ? "البريد" : "Email"}: <a href={mailHref} dir="ltr" className="font-semibold hover:underline">{COMPANY.email}</a>
          </p>
          <p className="mt-1 text-sm">
            {UI.whatsapp[locale]}: <a href={whatsAppHref(HOME.waMessage[locale])} data-event="whatsapp_click" target="_blank" rel="noopener noreferrer" dir="ltr" className="font-semibold hover:underline">wa.me/{COMPANY.phoneWhatsApp}</a>
          </p>
        </div>
        <div>
          <h2 className="font-semibold">{UI.nav.services[locale]}</h2>
          <ul className="mt-3 space-y-2 text-sm text-leaf-100">
            {SERVICES.map((s) => (
              <li key={s.slug}><Link href={href(locale, `services/${s.slug}`)} className="hover:underline">{s.name[locale]}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold">{locale === "ar" ? "روابط" : "Links"}</h2>
          <ul className="mt-3 space-y-2 text-sm text-leaf-100">
            {(["trees", "nursery", "faq", "about", "contact"] as const).map((k) => (
              <li key={k}><Link href={href(locale, k)} className="hover:underline">{UI.nav[k][locale]}</Link></li>
            ))}
            <li><Link href={href(locale, "request-quote")} className="hover:underline">{UI.nav.quote[locale]}</Link></li>
          </ul>
        </div>
      </div>
      <div className="container flex flex-wrap items-center justify-between gap-3 border-t border-leaf-800 pt-6 text-xs text-leaf-200">
        <p>
          © {new Date().getFullYear()} {locale === "ar" ? COMPANY.nameAr : COMPANY.name}. {UI.rights[locale]}.{" "}
          {locale === "ar" ? "علامة تابعة لشركة" : "A brand of"}{" "}
          <a href={locale === "ar" ? COMPANY.parent.url : `${COMPANY.parent.url}/en`} className="underline hover:text-white">{locale === "ar" ? COMPANY.legalNameAr : COMPANY.legalName}</a>
          {" · "}{locale === "ar" ? "س.ت" : "CR"} {COMPANY.registrationNumber}
        </p>
        <p className="flex gap-4">
          <Link href={href(locale, "privacy-policy")} className="hover:underline">{UI.legal.privacy[locale]}</Link>
          <Link href={href(locale, "terms")} className="hover:underline">{UI.legal.terms[locale]}</Link>
        </p>
      </div>
    </footer>
  );
}
