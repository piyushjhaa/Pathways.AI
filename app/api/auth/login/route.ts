import { NextResponse } from "next/server";
import { authenticateUser, setSession } from "@/lib/auth";

export async function POST(request: Request) {
  const body = (await request.json()) as { email?: string; password?: string };
  const user = authenticateUser(body.email || "", body.password || "");
  if (!user) {
    return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
  }
  await setSession(user);
  return NextResponse.json({ user });
}
