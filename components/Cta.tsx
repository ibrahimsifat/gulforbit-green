import Link from "next/link";
import { HOME_V1 as H } from "@/content/home";
import { UI } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { whatsAppHref } from "@/config/company";
import { composeMessage } from "@/lib/whatsapp";
import { IconWhatsApp } from "./icons";

/** Closing call-to-action band used at the foot of pages. */
export function CtaBand({ locale, message, title }: { locale: Locale; message?: string; title?: string }) {
  return (
    <section className="container mt-24">
      <div className="relative overflow-hidden rounded-media bg-forest-900 px-6 py-14 text-white md:px-14">
        <div className="bg-veins-light absolute inset-0" aria-hidden />
        <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow text-leaf-300 before:bg-leaf-300">{H.ctaEyebrow[locale]}</p>
            <h2 className="mt-3 max-w-2xl text-display-lg font-bold">{title ?? H.ctaTitle[locale]}</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <a href={whatsAppHref(message ?? composeMessage(locale, {}))} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp"><IconWhatsApp className="h-5 w-5" /> {UI.whatsappCta[locale]}</a>
            <Link href={href(locale, "request-quote")} className="btn border border-white/30 text-white hover:bg-white/10">{H.ctaQuote[locale]}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
