import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { newsStore } from "@/lib/news/store";
import { getSupabase } from "@/lib/supabase";

const ADMIN_EMAIL = "drew@worldshifttech.com";

async function verifyAdmin(req: NextRequest): Promise<boolean> {
  const token = req.headers.get("authorization")?.replace("Bearer ", "").trim();
  if (!token) return false;
  const { data, error } = await getSupabase().auth.getUser(token);
  return !error && data.user?.email === ADMIN_EMAIL;
}

// Puts a story on the page, or takes it down.
export async function POST(req: NextRequest) {
  if (!(await verifyAdmin(req))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id, status } = (await req.json()) as { id?: string; status?: string };
  if (!id || (status !== "live" && status !== "removed")) {
    return NextResponse.json({ error: "A story and where it goes are required" }, { status: 400 });
  }
  try {
    await newsStore.update(id, { status });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Could not save" }, { status: 500 });
  }
  revalidatePath("/news");
  return NextResponse.json({ ok: true });
}
