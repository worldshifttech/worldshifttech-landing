// The news tables in Supabase (supabase/news.sql). Only server code with the service key can read or write them.

import { getSupabase } from "@/lib/supabase";
import type { NewStory, RunLog, SavedStory, Store } from "./run";

type Row = {
  id: string;
  url: string;
  source_id: string;
  headline: string;
  author: string;
  published_on: string;
  tone: SavedStory["tone"];
  excerpt: string;
  note: string;
  event: string;
  topics: string[];
  ratings: SavedStory["ratings"];
  score: number;
  status: SavedStory["status"];
  duplicate_of: string | null;
  correction: string | null;
};

const fromRow = (row: Row): SavedStory => ({
  id: row.id,
  url: row.url,
  sourceId: row.source_id,
  headline: row.headline,
  author: row.author,
  publishedOn: row.published_on,
  tone: row.tone,
  excerpt: row.excerpt,
  note: row.note,
  event: row.event,
  topics: row.topics,
  ratings: row.ratings,
  score: row.score,
  status: row.status,
  duplicateOf: row.duplicate_of,
  correction: row.correction,
});

const toRow = (story: NewStory): Omit<Row, "id"> => ({
  url: story.url,
  source_id: story.sourceId,
  headline: story.headline,
  author: story.author,
  published_on: story.publishedOn,
  tone: story.tone,
  excerpt: story.excerpt,
  note: story.note,
  event: story.event,
  topics: story.topics,
  ratings: story.ratings,
  score: story.score,
  status: story.status,
  duplicate_of: story.duplicateOf ?? null,
  correction: story.correction ?? null,
});

function need<T>(result: { data: T | null; error: { message: string } | null }): T {
  if (result.error) throw new Error(result.error.message);
  return result.data as T;
}

export const newsStore: Store = {
  async recent(days) {
    const since = new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10);
    const rows = need(
      await getSupabase().from("news_stories").select("*").gte("published_on", since).order("published_on", { ascending: false }),
    );
    return (rows as Row[]).map(fromRow);
  },
  async add(story) {
    return fromRow(need(await getSupabase().from("news_stories").insert(toRow(story)).select("*").single()) as Row);
  },
  async update(id, change) {
    const row: Record<string, unknown> = { checked_at: new Date().toISOString() };
    if (change.status) row.status = change.status;
    if (change.status === "live") row.live_at = row.checked_at;
    if (change.duplicateOf !== undefined) row.duplicate_of = change.duplicateOf;
    if (change.correction !== undefined) row.correction = change.correction;
    need(await getSupabase().from("news_stories").update(row).eq("id", id));
  },
  async log(run: RunLog) {
    need(
      await getSupabase().from("news_runs").insert({
        found: run.found,
        read: run.read,
        added: run.added,
        posted: run.posted,
        skipped: run.skipped,
        rechecked: run.rechecked,
        cost_usd: run.costUsd,
        error: run.error,
      }),
    );
  },
};

export async function liveStories(limit: number): Promise<SavedStory[]> {
  const rows = need(
    await getSupabase()
      .from("news_stories")
      .select("*")
      .eq("status", "live")
      .order("published_on", { ascending: false })
      .limit(limit),
  );
  return (rows as Row[]).map(fromRow);
}

// The second outlets for the stories on the page, shown as "Also reported by".
export async function secondSources(ids: string[]): Promise<SavedStory[]> {
  if (!ids.length) return [];
  const rows = need(
    await getSupabase().from("news_stories").select("*").eq("status", "duplicate").in("duplicate_of", ids),
  );
  return (rows as Row[]).map(fromRow);
}
