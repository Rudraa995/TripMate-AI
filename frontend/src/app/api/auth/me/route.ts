import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth-server";

export async function GET() {
  const user = await getAuthUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, gender: user.gender } });
}
