import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { Breadcrumbs } from "./Breadcrumbs";
import { Img } from "./Img";

/**
 * Inner-page header. `image` gives a full-bleed dark photo band (nursery photo);
 * without it the header sits on sand with the leaf-vein pattern.
 */
export function PageHero({
  locale, crumbs, eyebrow, title, intro, image, imageAlt, children,
}: {
  locale: Locale;
  crumbs: { name: string; path: string }[];
  eyebrow?: string;
  title: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  if (image) {
    return (
      <section className="relative isolate overflow-hidden bg-forest-900 text-white">
        <Img name={image} alt={imageAlt ?? ""} priority sizes="100vw" className="absolute inset-0 -z-20 h-full w-full" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-900 via-forest-900/80 to-forest-900/40" />
        <div className="container pb-16 pt-10 md:pb-24 md:pt-14">
          <Breadcrumbs locale={locale} items={crumbs} tone="light" />
          <div className="mt-10 max-w-3xl md:mt-16">
            {eyebrow && <p className="rise eyebrow text-leaf-300 before:bg-leaf-300">{eyebrow}</p>}
            <h1 className="mt-3 text-display-xl font-bold">{title}</h1>
            {intro && <p className="mt-5 text-lg text-leaf-100/90 md:text-xl">{intro}</p>}
            {children && <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "200ms" }}>{children}</div>}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="relative overflow-hidden border-b border-forest-700/10">
      <div className="bg-veins absolute inset-0" aria-hidden />
      <div className="container relative pb-14 pt-10 md:pb-20">
        <Breadcrumbs locale={locale} items={crumbs} />
        <div className="mt-10 max-w-3xl">
          {eyebrow && <p className="rise eyebrow">{eyebrow}</p>}
          <h1 className="mt-3 text-display-xl font-bold">{title}</h1>
          {intro && <p className="mt-5 text-lg text-bark-700">{intro}</p>}
          {children && <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "200ms" }}>{children}</div>}
        </div>
      </div>
    </section>
  );
}
