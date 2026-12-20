import { getCanonicalUrl } from "./urls";

/** schema.org ItemList for hub pages (services, species). */
export function itemListSchema(locale: string, name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: getCanonicalUrl(locale, it.path) })),
  };
}
