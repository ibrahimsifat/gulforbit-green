import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @type {import('next').NextConfig} */
const base = {
  poweredByHeader: false,
  trailingSlash: false,
  images: { unoptimized: true },
  experimental: { optimizePackageImports: ["lucide-react"] },
};

// Production is a static export; scripts/finalize-export.mjs moves the Arabic
// pages (out/ar/**) to the site root. The dev server does the same mapping
// with rewrites, so `/services` serves the Arabic page in both.
export default function config(phase) {
  if (phase !== PHASE_DEVELOPMENT_SERVER) return { ...base, output: "export" };
  return {
    ...base,
    rewrites: async () => [
      { source: "/", destination: "/ar" },
      { source: "/:path((?!en$|en/|ar$|ar/|_next/|images/|fonts/|icon.svg|llms.txt|robots.txt|sitemap.xml).*)", destination: "/ar/:path" },
    ],
    redirects: async () => [
      { source: "/ar", destination: "/", permanent: true },
      { source: "/ar/:path*", destination: "/:path*", permanent: true },
    ],
  };
}
