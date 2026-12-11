import { NextResponse, type NextRequest } from "next/server";

const WORK_ORIGIN = "https://work.tito.website";
const LANDING_PATH = "/negocios";
/** Routes that only exist on work.tito.website. */
const WORK_ONLY = ["/solicitud", "/privacidad", "/admin"];

const isWorkHost = (host: string) => host.startsWith("work.");
const isMainProductionHost = (host: string) => host === "tito.website" || host === "www.tito.website";
const isWorkOnly = (pathname: string) =>
  pathname === LANDING_PATH || WORK_ONLY.some((path) => pathname === path || pathname.startsWith(`${path}/`));

/**
 * work.tito.website serves the local-business landing at "/" plus its form, privacy page and admin.
 * Locally: http://work.localhost:3000
 * On the main domain those paths redirect to the subdomain, so there is one canonical URL.
 */
export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").toLowerCase();
  const { pathname, search } = request.nextUrl;

  if (isWorkHost(host)) {
    if (pathname === "/") {
      const url = request.nextUrl.clone();
      url.pathname = LANDING_PATH;
      return NextResponse.rewrite(url);
    }
    if (pathname === LANDING_PATH) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url, 308);
    }
    return NextResponse.next();
  }

  if (isMainProductionHost(host) && isWorkOnly(pathname)) {
    const target = pathname === LANDING_PATH ? "/" : pathname;
    return NextResponse.redirect(`${WORK_ORIGIN}${target}${search}`, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/negocios", "/solicitud", "/privacidad", "/admin/:path*"],
};
