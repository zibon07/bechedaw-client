import { getSessionCookie } from "better-auth/cookies";
import { NextResponse } from "next/server";

// A quick cookie check that sends visitors to the login page and back again.
// The real session and role checks happen in requireRole and in the API.
export function proxy(request) {
  if (getSessionCookie(request)) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("next", pathname + search);
  return NextResponse.redirect(loginUrl);
}

export const config = { matcher: ["/dashboard/:path*", "/checkout/:path*", "/payment/:path*"] };
