import type { Faq } from "@/content/services";
import type { Locale } from "@/lib/i18n";
import { IconPlus } from "./icons";

export function FaqList({ faqs, locale }: { faqs: Faq[]; locale: Locale }) {
  return (
    <div className="divide-y divide-forest-700/10 border-y border-forest-700/10">
      {faqs.map((f) => (
        <details key={f.q.en} className="faq group">
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-4 font-display font-semibold text-forest-900 hover:text-sap-600">
            <h3>{f.q[locale]}</h3>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-forest-700/15 text-sap-600 transition-transform duration-300 group-open:rotate-45 group-open:bg-sap-500 group-open:text-white" aria-hidden>
              <IconPlus className="h-4 w-4" />
            </span>
          </summary>
          <p className="pb-5 pe-12 leading-relaxed text-bark-700">{f.a[locale]}</p>
        </details>
      ))}
    </div>
  );
}

export function faqSchema(faqs: Faq[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q[locale], acceptedAnswer: { "@type": "Answer", text: f.a[locale] } })),
  };
}
