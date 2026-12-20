"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { COMPANY, telHref } from "@/config/company";
import { SERVICES } from "@/content/services";
import { UI } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { composeWhatsApp } from "@/lib/whatsapp";
import { IconArrow, IconChevron, IconClose, IconList, IconMenu, IconPhone, IconWhatsApp, SERVICE_ICONS } from "./icons";
import { LangSwitch } from "./LangSwitch";
import { Logo } from "./Logo";
import { useRequestList } from "./request/RequestList";

const LINKS = [
  ["trees", "trees"],
  ["nursery", "nursery"],
  ["about", "about"],
  ["contact", "contact"],
] as const;

const T = {
  services: { ar: "خدماتنا للمشاريع", en: "Services for projects" },
  all: { ar: "كل الخدمات", en: "All services" },
  nurseryCard: { ar: "شاهد مشتلنا في الرياض", en: "See our nursery in Riyadh" },
  list: { ar: "قائمة الطلب", en: "Request list" },
};

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [sheet, setSheet] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const { items, bump, setOpen } = useRequestList();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // Close menus on navigation and on Escape.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset UI when the route changes
    setMega(false);
    setSheet(false);
  }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setMega(false), setSheet(false));
    const onClick = (e: MouseEvent) => mega && megaRef.current && !megaRef.current.contains(e.target as Node) && setMega(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onClick);
    return () => (window.removeEventListener("keydown", onKey), window.removeEventListener("click", onClick));
  }, [mega]);
  useEffect(() => {
    document.documentElement.style.overflow = sheet ? "hidden" : "";
  }, [sheet]);

  const active = (path: string) => pathname?.replace(/^\/en/, "").startsWith(`/${path}`);
  const link = "link-grow whitespace-nowrap py-1 text-[15px] font-medium text-forest-800 hover:text-forest-900";

  return (
    <header className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${scrolled || mega ? "bg-sand-50/95 shadow-[0_1px_0_rgba(14,59,44,0.08)] backdrop-blur" : "bg-sand-100"}`}>
      <div ref={megaRef} className="relative">
        <div className={`container flex items-center justify-between gap-2 max-[359px]:px-4 sm:gap-4 transition-[height] duration-300 ${scrolled ? "h-16" : "h-[76px]"}`}>
          <Link href={href(locale)} className="min-w-0">
            <Logo locale={locale} />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="main">
            <button type="button" onClick={() => setMega((v) => !v)} aria-expanded={mega} aria-controls="mega" className={`${link} inline-flex items-center gap-1`}>
              {UI.nav.services[locale]}
              <IconChevron className={`h-4 w-4 transition-transform duration-200 ${mega ? "rotate-180" : ""}`} />
            </button>
            {LINKS.map(([key, path]) => (
              <Link key={key} href={href(locale, path)} aria-current={active(path) ? "page" : undefined} className={`${link} ${active(path) ? "text-sap-600" : ""}`}>
                {UI.nav[key][locale]}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LangSwitch locale={locale} label={UI.otherLang[locale]} />
            <a href={telHref} data-event="phone_click" dir="ltr" className="hidden items-center gap-1.5 whitespace-nowrap rounded-tag px-2 py-2 text-sm font-semibold text-forest-800 hover:bg-shoot-100 xl:inline-flex">
              <IconPhone className="h-4 w-4 text-sap-500" /> <span className="num">{locale === "ar" ? COMPANY.phoneLocal : COMPANY.phone}</span>
            </a>
            <button type="button" onClick={() => setOpen(true)} className="relative inline-flex h-11 items-center gap-1.5 rounded-tag px-2 text-sm sm:px-2.5 font-semibold text-forest-800 hover:bg-shoot-100">
              <span className="relative">
                <IconList className="h-6 w-6 text-sap-500" />
                <span key={bump} className={`num absolute -top-2 -end-2.5 grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-bold ${items.length ? "pop bg-sap-500 text-white" : "bg-forest-700/10 text-forest-800"}`}>
                  {items.length}
                </span>
              </span>
              <span className="sr-only xl:not-sr-only xl:whitespace-nowrap xl:ps-1.5">{T.list[locale]}</span>
            </button>
            <Link href={href(locale, "request-quote")} className="btn-primary hidden min-h-[44px] whitespace-nowrap text-sm md:inline-flex">
              {UI.nav.quote[locale]}
            </Link>
            <button type="button" onClick={() => setSheet(true)} className="rounded-tag p-1.5 text-forest-900 hover:bg-shoot-100 sm:p-2 lg:hidden" aria-label="menu" aria-expanded={sheet}>
              <IconMenu className="h-7 w-7" />
            </button>
          </div>
        </div>

        {/* Services mega-panel (desktop) */}
        <div id="mega" hidden={!mega} className="absolute inset-x-0 top-full border-t border-forest-700/10 bg-sand-50 shadow-raise">
          <div className="container grid gap-8 py-8 lg:grid-cols-[1fr_300px]">
            <div>
              <p className="eyebrow">{T.services[locale]}</p>
              <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-2 xl:grid-cols-3">
                {SERVICES.map((s) => {
                  const Icon = SERVICE_ICONS[s.icon];
                  return (
                    <li key={s.slug}>
                      <Link href={href(locale, `services/${s.slug}`)} className="group flex items-start gap-3 rounded-media p-3 hover:bg-shoot-100">
                        <Icon className="mt-0.5 h-7 w-7 shrink-0 text-sap-500" />
                        <span>
                          <span className="block font-display font-semibold text-forest-900 group-hover:text-sap-600">{s.name[locale]}</span>
                          <span className="mt-0.5 line-clamp-2 block text-sm text-bark-500">{s.includes[locale][0]}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link href={href(locale, "services")} className="link-grow mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sap-600">
                {T.all[locale]} <IconArrow className="h-4 w-4" />
              </Link>
            </div>
            <Link href={href(locale, "nursery")} className="group relative hidden overflow-hidden rounded-media lg:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/nursery/drip-irrigated-rows-480.webp" alt="" className="h-full max-h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-forest-900/90 to-transparent p-4 pt-10 font-semibold text-white">
                {T.nurseryCard[locale]} <IconArrow className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile sheet */}
      <div hidden={!sheet} className="fixed inset-0 z-50 overflow-y-auto bg-forest-900 bg-veins-light text-white lg:hidden" role="dialog" aria-modal="true" aria-label="menu">
        <div className="container flex h-[76px] items-center justify-between">
          <Logo locale={locale} tone="light" />
          <button type="button" onClick={() => setSheet(false)} className="rounded-tag p-2 hover:bg-white/10" aria-label="close"><IconClose className="h-7 w-7" /></button>
        </div>
        <nav className="container pb-40 pt-4" aria-label="mobile">
          <p className="text-sm font-semibold text-leaf-300">{T.services[locale]}</p>
          <ul className="mt-3 grid gap-1">
            {SERVICES.map((s) => {
              const Icon = SERVICE_ICONS[s.icon];
              return (
                <li key={s.slug}>
                  <Link href={href(locale, `services/${s.slug}`)} className="flex min-h-[52px] items-center gap-3 rounded-tag px-2 text-lg hover:bg-white/10">
                    <Icon className="h-6 w-6 text-leaf-300" /> {s.name[locale]}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-6 grid gap-1 border-t border-white/10 pt-6">
            {([...LINKS, ["faq", "faq"], ["quote", "request-quote"]] as const).map(([key, path]) => (
              <li key={key}>
                <Link href={href(locale, path)} className="flex min-h-[52px] items-center justify-between rounded-tag px-2 font-display text-2xl font-semibold hover:bg-white/10">
                  {UI.nav[key][locale]} <IconArrow className="h-5 w-5 text-leaf-300" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="fixed inset-x-0 bottom-0 grid grid-cols-2 gap-2 bg-forest-900/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <a href={telHref} data-event="phone_click" className="btn border border-white/25 text-white"><IconPhone className="h-5 w-5" /> {UI.call[locale]}</a>
          <a href={composeWhatsApp(locale, {})} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="btn-whatsapp"><IconWhatsApp className="h-5 w-5" /> {UI.whatsapp[locale]}</a>
        </div>
      </div>
    </header>
  );
}
