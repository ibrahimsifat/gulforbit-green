import Link from "next/link";
import { createBreadcrumbSchema } from "@/lib/seo/structured-data";
import { href, type Locale } from "@/lib/i18n";
import { UI } from "@/content/site";
import { JsonLd } from "./JsonLd";

export function Breadcrumbs({ locale, items, tone = "dark" }: { locale: Locale; items: { name: string; path: string }[]; tone?: "dark" | "light" }) {
  const all = [{ name: UI.nav.home[locale], path: "" }, ...items];
  const muted = tone === "dark" ? "text-bark-500" : "text-leaf-100/70";
  const current = tone === "dark" ? "text-forest-900" : "text-white";
  return (
    <>
      <nav aria-label="breadcrumb" className={`text-sm ${muted}`}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((item, i) => (
            <li key={item.path} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden className="opacity-50">/</span>}
              {i < all.length - 1 ? (
                <Link href={href(locale, item.path)} className="link-grow hover:opacity-100">{item.name}</Link>
              ) : (
                <span aria-current="page" className={`font-medium ${current}`}>{item.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={createBreadcrumbSchema(all.map((i) => ({ name: i.name, url: href(locale, i.path) })))} />
    </>
  );
}
