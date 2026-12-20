import Link from "next/link";
import { COMPANY, mailHref, telHref } from "@/config/company";
import { SERVICES } from "@/content/services";
import { UI } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { composeWhatsApp } from "@/lib/whatsapp";
import { DripLine } from "./DripLine";
import { IconClock, IconMail, IconPhone, IconPin, IconWhatsApp } from "./icons";
import { Logo } from "./Logo";
import { ProfileLink } from "./ProfileDownload";

const T = {
  links: { ar: "روابط", en: "Links" },
  reach: { ar: "تواصل", en: "Reach us" },
  hours: { ar: "الأحد – الخميس، 8 ص – 5 م", en: "Sun – Thu, 8:00 – 17:00" },
  place: { ar: "المشتل: الرياض · نخدم الرياض والخرج وخارجهما", en: "Nursery: Riyadh · Serving Riyadh, Al-Kharj and beyond" },
  brandOf: { ar: "علامة تابعة لشركة", en: "A brand of" },
  cr: { ar: "س.ت", en: "CR" },
};

export function Footer({ locale }: { locale: Locale }) {
  const item = "flex items-start gap-2.5 text-sm text-leaf-100";
  return (
    <footer className="relative mt-24 bg-forest-900 bg-veins-light pb-[calc(6rem+env(safe-area-inset-bottom))] text-white md:pb-28">
      <DripLine tone="light" className="absolute inset-x-0 -top-px" />
      <div className="container grid gap-12 pb-12 pt-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo locale={locale} tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-leaf-100/90">{UI.footerTagline[locale]}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-leaf-300">{UI.nav.services[locale]}</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}><Link href={href(locale, `services/${s.slug}`)} className="link-grow text-leaf-100 hover:text-white">{s.name[locale]}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-leaf-300">{T.links[locale]}</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {(["trees", "nursery", "faq", "about", "contact", "quote"] as const).map((k) => (
              <li key={k}><Link href={href(locale, k === "quote" ? "request-quote" : k)} className="link-grow text-leaf-100 hover:text-white">{UI.nav[k][locale]}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-leaf-300">{T.reach[locale]}</h2>
          <ul className="mt-4 space-y-3">
            <li className={item}><IconPhone className="h-5 w-5 shrink-0 text-leaf-300" /><a href={telHref} data-event="phone_click" dir="ltr" className="num link-grow">{locale === "ar" ? COMPANY.phoneLocal : COMPANY.phone}</a></li>
            <li className={item}><IconWhatsApp className="h-5 w-5 shrink-0 text-leaf-300" /><a href={composeWhatsApp(locale, {})} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="link-grow">{UI.whatsappCta[locale]}</a></li>
            <li className={item}><IconMail className="h-5 w-5 shrink-0 text-leaf-300" /><a href={mailHref} dir="ltr" className="link-grow">{COMPANY.email}</a></li>
            <li className={item}><IconClock className="h-5 w-5 shrink-0 text-leaf-300" />{T.hours[locale]}</li>
            <li className={item}><IconPin className="h-5 w-5 shrink-0 text-leaf-300" />{T.place[locale]}</li>
            <li className={item}><ProfileLink locale={locale} className="link-grow text-leaf-100 hover:text-white [&>svg]:text-leaf-300" /></li>
          </ul>
        </div>
      </div>
      <div className="container flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-leaf-100/80">
        <p>
          © {new Date().getFullYear()} {locale === "ar" ? COMPANY.nameAr : COMPANY.name} · {T.brandOf[locale]}{" "}
          <a href={locale === "ar" ? COMPANY.parent.url : `${COMPANY.parent.url}/en`} className="underline decoration-leaf-300/50 underline-offset-2 hover:text-white">{locale === "ar" ? COMPANY.legalNameAr : COMPANY.legalName}</a>
          {" · "}{T.cr[locale]} <span className="num">{COMPANY.registrationNumber}</span>
        </p>
        <p className="flex gap-5">
          <Link href={href(locale, "privacy-policy")} className="hover:text-white">{UI.legal.privacy[locale]}</Link>
          <Link href={href(locale, "terms")} className="hover:text-white">{UI.legal.terms[locale]}</Link>
        </p>
      </div>
    </footer>
  );
}
