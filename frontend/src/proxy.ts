import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

const protectedPaths = ["/dashboard", "/chatbot", "/planner", "/destinations", "/budget", "/trips", "/profile"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = getSessionCookie(request);
  const isProtected = protectedPaths.some((p) => pathname === p || pathname.startsWith(p + "/"));
  const isLogin = pathname === "/login" || pathname === "/signup";

  if (isProtected && !sessionCookie) return NextResponse.redirect(new URL("/login", request.url));
  if (isLogin && sessionCookie) return NextResponse.redirect(new URL("/dashboard", request.url));
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/chatbot/:path*", "/planner/:path*", "/destinations/:path*", "/budget/:path*", "/trips/:path*", "/profile/:path*", "/login", "/signup"],
};