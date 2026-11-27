import { NextResponse } from "next/server";
import { hashPassword, rateLimit } from "@/lib/auth-server";
import { supabase } from "@/lib/supabase";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!rateLimit(`signup:${ip}`, 5, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const { username, email, password, gender } = body;

  if (!username || !email || !password) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Invalid email format." }, { status: 400 });
  }
  if (String(password).length < 8) {
    return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
  }

  // duplicate check
  const { data: existing } = await supabase.from("users").select("id").eq("email", email).single();
  if (existing) {
    return NextResponse.json({ error: "Email already exists." }, { status: 409 });
  }

  const id = `u_${Date.now()}`;
  const password_hash = await hashPassword(password);

  const { error: insertError } = await supabase.from("users").insert({
    id,
    password_hash,
    name: username,
    email,
    gender: gender ?? null,
    avatar: gender === "female" ? "/avatars/female.svg" : gender === "male" ? "/avatars/male.svg" : "",
    total_trips: 0,
    places_visited: 0,
    countries_explored: 0,
    completed_trips: 0,
    preferences: {
      favoriteDestinations: [],
      travelType: "Adventure",
      budgetPreference: "Medium",
      transportation: "Flight",
      accommodation: "Hotel",
    },
  });

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json({ message: "Account created. Please log in.", user: { id, name: username, email, gender } });
}
