import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyRefreshToken, signAccessToken } from "@/lib/auth-server";

export async function POST() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refresh_token")?.value;
  if (!refreshToken) return NextResponse.json({ error: "No refresh token." }, { status: 401 });

  const payload = verifyRefreshToken(refreshToken);
  if (!payload) return NextResponse.json({ error: "Invalid refresh token." }, { status: 401 });

  const newAccess = signAccessToken({ id: payload.id, email: payload.email, name: payload.name, gender: payload.gender });
  cookieStore.set("access_token", newAccess, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 15,
  });

  return NextResponse.json({ user: { id: payload.id, name: payload.name, email: payload.email, gender: payload.gender } });
}
