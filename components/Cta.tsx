import { HOME, UI } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { WhatsAppButton } from "./WhatsAppButton";

export function CtaBand({ locale, message }: { locale: Locale; message?: string }) {
  return (
    <section className="container mt-16">
      <div className="rounded-2xl bg-leaf-800 px-6 py-10 text-center text-white md:px-12">
        <h2 className="text-2xl font-bold md:text-3xl">{HOME.ctaTitle[locale]}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-leaf-100">{HOME.ctaBody[locale]}</p>
        <WhatsAppButton message={message ?? HOME.waMessage[locale]} label={UI.whatsappCta[locale]} variant="light" className="mt-6" />
      </div>
    </section>
  );
}
