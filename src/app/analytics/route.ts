import { NextResponse } from "next/server";
import { listUsers } from "@/data/usersRepo";
import { buildUserAnalytics } from "@/services/analyticsService";

export async function GET() {
  try {
    const users = await listUsers();
    const analytics = buildUserAnalytics(users);
    return NextResponse.json({ analytics });
  } catch (err) {
    console.error("[GET /api/analytics] error:", err);
    return NextResponse.json({ error: "Failed to compute analytics" }, { status: 500 });
  }
}
