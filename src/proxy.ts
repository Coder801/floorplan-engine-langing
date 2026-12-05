import { NextResponse, type NextRequest } from "next/server";
import { isLocale, negotiateLocale } from "@/i18n/locales";

// A path without a language prefix ("/", "/#pricing") goes to the browser's language.
// Pages under /uk, /ru, /en are static; only this redirect runs per request.
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (isLocale(first)) return NextResponse.next();
  const locale = negotiateLocale(request.headers.get("accept-language"));
  const url = new URL(`/${locale}${pathname === "/" ? "" : pathname}${search}`, request.url);
  return NextResponse.redirect(url);
}

export const config = {
  // Not for Next internals and files with an extension (icon.svg, robots.txt).
  matcher: ["/((?!_next|.*\\..*).*)"],
};
