import { NextRequest, NextResponse } from "next/server";
import { loginUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const { fullName, password } = await req.json();

  if (!fullName?.trim() || !password) {
    return NextResponse.json({ error: "Name and password are required." }, { status: 400 });
  }

  const result = await loginUser(fullName, password);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 401 });
  }

  return NextResponse.json({ user: result.user });
}
