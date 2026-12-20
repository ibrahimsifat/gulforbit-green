import type { Locale } from "@/lib/i18n";
import { IconArrow } from "./icons";

/** The company profile PDF (Claude Design export, compressed). Replace the file to update it. */
export const PROFILE_PDF = "/profile/gulf-orbit-green-company-profile-2026.pdf";
const FILE_NAME = "Gulf-Orbit-Green-Company-Profile-2026.pdf";

const T = {
  eyebrow: { ar: "الملف التعريفي 2026", en: "Company profile 2026" },
  title: { ar: "حمّل الملف التعريفي لجلف أوربت جرين", en: "Download the Gulf Orbit Green company profile" },
  text: {
    ar: "17 صفحة: خدماتنا العشر، كتالوج النباتات، صور مشتلنا، آلية العمل وبيانات الشركة. شاركه مع فريقك أو الاستشاري أو إدارة المشتريات.",
    en: "17 pages: our ten services, the plant catalogue, nursery photos, how we work and company details. Share it with your team, consultant or procurement.",
  },
  btn: { ar: "تحميل الملف التعريفي", en: "Download profile" },
  meta: { ar: "PDF · 17 صفحة · 2.3 ميغابايت", en: "PDF · 17 pages · 2.3 MB" },
  link: { ar: "الملف التعريفي (PDF)", en: "Company profile (PDF)" },
};

function DownloadIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5" />
      <path d="M5 19h14" />
    </svg>
  );
}

/** Small inline link (footer, lists). */
export function ProfileLink({ locale, className = "" }: { locale: Locale; className?: string }) {
  return (
    <a href={PROFILE_PDF} download={FILE_NAME} data-event="profile_download" className={`inline-flex items-center gap-2 ${className}`}>
      <DownloadIcon className="h-4 w-4" /> {T.link[locale]}
    </a>
  );
}

/** Feature band with a booklet illustration and the download button. */
export function ProfileDownload({ locale, className = "" }: { locale: Locale; className?: string }) {
  return (
    <section className={`container ${className}`} aria-labelledby="profile-dl">
      <div className="relative grid items-center gap-10 overflow-hidden rounded-media bg-forest-900 p-7 text-white md:grid-cols-[auto_1fr] md:p-12" data-reveal>
        <div className="bg-veins-light absolute inset-0" aria-hidden />

        {/* Booklet: three stacked A4-landscape sheets */}
        <div className="relative mx-auto h-[150px] w-[230px] md:h-[170px] md:w-[260px]" aria-hidden>
          <div className="absolute inset-0 translate-x-4 translate-y-4 rotate-[4deg] rounded-md bg-forest-700/80 ring-1 ring-white/10" />
          <div className="absolute inset-0 translate-x-2 translate-y-2 rotate-[2deg] rounded-md bg-sand-200 ring-1 ring-black/5" />
          <div className="absolute inset-0 overflow-hidden rounded-md bg-[#082A1F] shadow-raise ring-1 ring-white/15">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/nursery/hero-wide-720.webp" alt="" width={720} height={456} className="absolute inset-0 h-full w-full object-cover opacity-40" loading="lazy" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#082A1F] via-[#082A1F]/70 to-[#082A1F]/30" />
            <div className="absolute inset-2 rounded-sm border border-[#C2A36B]/50" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-lockup-light-900.webp" alt="" width={900} height={450} className="absolute end-4 top-4 h-9 w-auto" loading="lazy" decoding="async" />
            <span className="absolute bottom-4 start-4 font-display text-3xl font-extralight tracking-wide text-[#E2CFA6]">2026</span>
            <span className="absolute bottom-5 end-4 text-xs font-semibold text-leaf-300">{T.eyebrow[locale]}</span>
          </div>
        </div>

        <div className="relative">
          <p className="text-sm font-semibold text-leaf-300">{T.eyebrow[locale]}</p>
          <h2 id="profile-dl" className="mt-2 text-2xl font-bold md:text-3xl">{T.title[locale]}</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-leaf-100/90">{T.text[locale]}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a href={PROFILE_PDF} download={FILE_NAME} data-event="profile_download" className="btn min-h-[48px] bg-leaf-300 text-forest-900 hover:bg-white">
              <DownloadIcon /> {T.btn[locale]}
            </a>
            <a href={PROFILE_PDF} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-100 underline-offset-4 hover:underline">
              {locale === "ar" ? "عرض في المتصفح" : "View in browser"} <IconArrow className="h-4 w-4" />
            </a>
            <span className="num text-xs text-leaf-100/70">{T.meta[locale]}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
