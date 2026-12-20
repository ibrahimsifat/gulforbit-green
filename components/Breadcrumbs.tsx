import Link from "next/link";
import { createBreadcrumbSchema } from "@/lib/seo/structured-data";
import { href, type Locale } from "@/lib/i18n";
import { UI } from "@/content/site";
import { JsonLd } from "./JsonLd";

export function Breadcrumbs({ locale, items }: { locale: Locale; items: { name: string; path: string }[] }) {
  const all = [{ name: UI.nav.home[locale], path: "" }, ...items];
  return (
    <>
      <nav aria-label="breadcrumb" className="text-sm text-gray-500">
        <ol className="flex flex-wrap items-center gap-1">
          {all.map((item, i) => (
            <li key={item.path} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden>/</span>}
              {i < all.length - 1 ? (
                <Link href={href(locale, item.path)} className="hover:text-leaf-700">{item.name}</Link>
              ) : (
                <span aria-current="page" className="text-gray-700">{item.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={createBreadcrumbSchema(all.map((i) => ({ name: i.name, url: href(locale, i.path) })))} />
    </>
  );
}
