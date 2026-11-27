import { NextResponse } from "next/server";
import { comparePassword, signAccessToken, signRefreshToken, setAuthCookies, rateLimit } from "@/lib/auth-server";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!rateLimit(`login:${ip}`, 10, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const { identifier, password } = body;

  if (!identifier || !password) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 400 });
  }

  // find user by email or name
  let query = supabase.from("users").select("*");
  if (String(identifier).includes("@")) {
    query = query.eq("email", identifier);
  } else {
    query = query.eq("name", identifier);
  }
  const { data: user, error } = await query.single();

  if (error || !user || !user.password_hash) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const ok = await comparePassword(password, user.password_hash);
  if (!ok) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const payload = { id: user.id, email: user.email, name: user.name, gender: user.gender };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  await setAuthCookies(accessToken, refreshToken);

  return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, gender: user.gender } });
}
