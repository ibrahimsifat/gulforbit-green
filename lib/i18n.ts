import { getLocalizedPath } from "@/lib/seo/urls";

export type Locale = "ar" | "en";
export type L<T = string> = { ar: T; en: T };

/** Localized internal href: Arabic unprefixed, English under /en. */
export const href = (locale: Locale, path = "") => getLocalizedPath(locale, path);

export const pick = <T,>(value: L<T>, locale: Locale): T => value[locale];
