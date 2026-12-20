import { NextResponse, type NextRequest } from "next/server";
import { localizedPath } from "./i18n/config";

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const english = path === "/en" || path.startsWith("/en/");
  const headers = new Headers(request.headers);
  headers.set("x-site-locale", english ? "en" : "de");
  headers.set("x-site-path", path);
  headers.set("x-site-origin", request.nextUrl.origin);
  if (english) {
    const url = request.nextUrl.clone();
    url.pathname = localizedPath(path, "de");
    return NextResponse.rewrite(url, { request: { headers } });
  }
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
