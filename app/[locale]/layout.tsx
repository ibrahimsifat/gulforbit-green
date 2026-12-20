import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type React from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { Motion } from "@/components/Motion";
import { RequestDrawer } from "@/components/request/RequestDrawer";
import { RequestListProvider } from "@/components/request/RequestList";
import { UI } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { SEO_CONFIG, isLocale } from "@/lib/seo";
import "../globals.css";

// Preload only the current locale's heading + body fonts (LCP text).
const FONT_PRELOADS: Record<Locale, string[]> = {
  ar: ["/fonts/alexandria-arabic-500-700.woff2", "/fonts/plex-arabic-arabic-400.woff2"],
  en: ["/fonts/alexandria-latin-500-700.woff2", "/fonts/plex-sans-latin-400-600.woff2"],
};

export const viewport: Viewport = { themeColor: "#1d5e33", width: "device-width", initialScale: 1, viewportFit: "cover" };

export const metadata: Metadata = {
  metadataBase: new URL(SEO_CONFIG.siteUrl),
  icons: {
    icon: [
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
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
    <html lang={meta.lang} dir={meta.dir} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide [data-reveal] content only when JS will reveal it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {FONT_PRELOADS[locale].map((f) => (
          <link key={f} rel="preload" href={f} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
      </head>
      <body className="font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded focus:rounded-tag focus:bg-white focus:p-3">
          {UI.skip[locale]}
        </a>
        <RequestListProvider>
          <Header locale={locale} />
          <main id="main">{children}</main>
          <Footer locale={locale} />
          <MobileBar locale={locale} />
          <RequestDrawer locale={locale} />
        </RequestListProvider>
        <Motion />
      </body>
    </html>
  );
}
