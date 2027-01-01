import { timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { fetchText } from "@/lib/news/feeds";
import { claudeModel } from "@/lib/news/model";
import { findNews } from "@/lib/news/run";
import { SOURCES } from "@/lib/news/sources";
import { newsStore } from "@/lib/news/store";
import { site } from "@/lib/site";

// Vercel's scheduler opens this address with the CRON_SECRET. It isn't in vercel.json yet: the schedule
// starts on Drew's yes (NOTES.md, Session 94).
export const dynamic = "force-dynamic";
export const maxDuration = 300;

function isScheduler(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const sent = Buffer.from(request.headers.get("authorization") ?? "");
  const wanted = Buffer.from(`Bearer ${secret}`);
  return sent.length === wanted.length && timingSafeEqual(sent, wanted);
}

export async function GET(request: Request) {
  if (!isScheduler(request)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (!site.news.fromDatabase) return NextResponse.json({ off: true });

  const log = await findNews({
    sources: SOURCES,
    get: fetchText,
    model: claudeModel(),
    store: newsStore,
    today: new Date().toLocaleDateString("en-CA", { timeZone: "America/Denver" }),
    postByItself: site.news.postByItself,
  });
  revalidatePath("/news");
  return NextResponse.json(log, { status: log.error ? 500 : 200 });
}
