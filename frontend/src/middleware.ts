import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "dev_secret");

const protectedPaths = ["/dashboard", "/chatbot", "/planner", "/destinations", "/budget", "/trips", "/profile"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get("access_token")?.value;
  const refreshToken = request.cookies.get("refresh_token")?.value;

  const isProtected = protectedPaths.some((p) => pathname === p || pathname.startsWith(p + "/"));
  const isLogin = pathname === "/login" || pathname === "/signup";

  let isAuthenticated = false;
  if (accessToken) {
    try {
      await jwtVerify(accessToken, JWT_SECRET);
      isAuthenticated = true;
    } catch {
      isAuthenticated = !!refreshToken;
    }
  } else {
    isAuthenticated = !!refreshToken;
  }

  if (isProtected && !isAuthenticated) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isLogin && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/chatbot/:path*", "/planner/:path*", "/destinations/:path*", "/budget/:path*", "/trips/:path*", "/profile/:path*", "/login", "/signup"],
};
