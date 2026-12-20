import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware({
  ...routing,
  localeDetection: false,
});

export default function proxy(request: NextRequest) {
  // Every page URL is lowercase. Mixed-case variants (/About, /EN/About) used
  // to return 200 or a 307, so send them to the lowercase URL permanently.
  // Percent-escapes (%D8…) are left alone: their hex case carries no meaning.
  const { pathname } = request.nextUrl;
  if (/[A-Z]/.test(pathname.replace(/%[0-9A-Fa-f]{2}/g, ""))) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/%[0-9A-Fa-f]{2}|[^%]+/g, (part) =>
      part.startsWith("%") ? part : part.toLowerCase(),
    );
    return NextResponse.redirect(url, 308);
  }
  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api/|_next/|.*\\..*).*)"],
};
