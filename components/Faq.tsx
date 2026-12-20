import type { Faq } from "@/content/services";
import type { Locale } from "@/lib/i18n";

export function FaqList({ faqs, locale }: { faqs: Faq[]; locale: Locale }) {
  return (
    <div className="divide-y divide-leaf-100 rounded-xl border border-leaf-100 bg-white">
      {faqs.map((f) => (
        <details key={f.q.en} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-leaf-900">
            <h3>{f.q[locale]}</h3>
            <span className="text-leaf-600 transition-transform group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <p className="mt-3 leading-relaxed text-gray-700">{f.a[locale]}</p>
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
