import { Phone } from "lucide-react";
import { telHref, whatsAppHref } from "@/config/company";
import { HOME, UI } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Fixed bottom bar on mobile, floating WhatsApp button on desktop. */
export function MobileBar({ locale }: { locale: Locale }) {
  const wa = whatsAppHref(HOME.waMessage[locale]);
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-leaf-100 bg-white md:hidden">
        <a href={telHref} data-event="phone_click" className="flex items-center justify-center gap-2 py-3 font-semibold text-leaf-800">
          <Phone className="h-5 w-5" aria-hidden /> {UI.call[locale]}
        </a>
        <a href={wa} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="flex items-center justify-center gap-2 bg-[#1f9d55] py-3 font-semibold text-white">
          <WhatsAppIcon /> {UI.whatsapp[locale]}
        </a>
      </div>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        data-event="whatsapp_click"
        aria-label={UI.whatsappCta[locale]}
        className="fixed bottom-6 end-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-lg hover:bg-[#178246] md:flex"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  );
}
