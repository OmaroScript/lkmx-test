import { NextResponse } from "next/server";
import { createUser, listUsers } from "@/data/usersRepo";

export async function GET() {
  try {
    const users = await listUsers();
    return NextResponse.json({ users });
  } catch (err) {
    console.error("[GET /api/users] error:", err);
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { name?: string; email?: string };

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();

    if (!name || !email) {
      return NextResponse.json(
        { error: "name and email are required" },
        { status: 400 }
      );
    }

    const created = await createUser({ name, email });
    return NextResponse.json({ user: created }, { status: 201 });
  } catch (err: any) {
    const msg = String(err?.message ?? "");
    if (msg.toLowerCase().includes("duplicate key") || msg.toLowerCase().includes("unique")) {
      return NextResponse.json({ error: "Email already exists" }, { status: 409 });
    }

    console.error("[POST /api/users] error:", err);
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  }
}
