import { telHref } from "@/config/company";
import { UI } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { composeWhatsApp } from "@/lib/whatsapp";
import { IconPhone, IconWhatsApp } from "./icons";

/** Fixed call/WhatsApp bar on mobile, floating WhatsApp button on desktop. */
export function MobileBar({ locale }: { locale: Locale }) {
  const wa = composeWhatsApp(locale, {});
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-forest-700/10 bg-sand-50/95 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <a href={telHref} data-event="phone_click" className="btn border border-forest-700/20 bg-white text-forest-800">
          <IconPhone className="h-5 w-5 text-sap-500" /> {UI.call[locale]}
        </a>
        <a href={wa} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp">
          <IconWhatsApp className="h-5 w-5" /> {UI.whatsapp[locale]}
        </a>
      </div>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        data-event="whatsapp_click"
        aria-label={UI.whatsappCta[locale]}
        className="group fixed bottom-6 end-6 z-30 hidden h-14 items-center gap-2 rounded-full bg-whatsapp pe-4 ps-4 text-white shadow-raise transition-all hover:bg-whatsapp-dark md:flex"
      >
        <IconWhatsApp className="h-7 w-7" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap font-semibold transition-[max-width] duration-300 group-hover:max-w-[220px] group-focus-visible:max-w-[220px]">{UI.whatsappCta[locale]}</span>
      </a>
    </>
  );
}
