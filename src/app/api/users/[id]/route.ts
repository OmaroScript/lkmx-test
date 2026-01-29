import { NextRequest, NextResponse } from "next/server";
import { deleteUser, updateUser } from "@/data/usersRepo";

function parseId(paramsObj: { id: string }) {
  const id = Number(paramsObj.id);
  if (!Number.isInteger(id) || id <= 0) return null;
  return id;
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const id = parseId(resolvedParams);
    
    if (!id) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

    const body = (await req.json()) as { name?: string; email?: string };
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();

    if (!name || !email) {
      return NextResponse.json(
        { error: "name and email are required" },
        { status: 400 }
      );
    }

    const updated = await updateUser(id, { name, email });
    if (!updated) return NextResponse.json({ error: "User not found" }, { status: 404 });

    return NextResponse.json({ user: updated });
  } catch (err: any) {
    const msg = String(err?.message ?? "");
    if (msg.toLowerCase().includes("duplicate key") || msg.toLowerCase().includes("unique")) {
      return NextResponse.json({ error: "Email already exists" }, { status: 409 });
    }

    console.error("[PUT /api/users/:id] error:", err);
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const id = parseId(resolvedParams);
    
    if (!id) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

    const ok = await deleteUser(id);
    if (!ok) return NextResponse.json({ error: "User not found" }, { status: 404 });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[DELETE /api/users/:id] error:", err);
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
  }
}