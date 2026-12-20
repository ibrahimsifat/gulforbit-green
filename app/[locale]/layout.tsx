import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type React from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { UI } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { SEO_CONFIG, isLocale } from "@/lib/seo";
import "../globals.css";

const FONT_PRELOADS: Record<Locale, string[]> = {
  ar: ["/fonts/noto-kufi-arabic-v27-arabic.woff2"],
  en: ["/fonts/inter-v20-latin.woff2"],
};

export const viewport: Viewport = { themeColor: "#1d5e33", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SEO_CONFIG.siteUrl),
  icons: { icon: "/icon.svg" },
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {}),
  },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return SEO_CONFIG.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const meta = SEO_CONFIG.localeMetadata[locale];
  return (
    <html lang={meta.lang} dir={meta.dir}>
      <head>
        {FONT_PRELOADS[locale].map((f) => (
          <link key={f} rel="preload" href={f} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
      </head>
      <body className="font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:p-2">
          {UI.skip[locale]}
        </a>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <MobileBar locale={locale} />
      </body>
    </html>
  );
}
