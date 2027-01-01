"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { SavedStory } from "@/lib/news/run";
import { getSupabaseBrowser } from "@/lib/supabase";

export type DeskStory = SavedStory & { source: string };
export type DeskRun = {
  id: string;
  ran_at: string;
  found: number;
  read: number;
  added: string[];
  posted: string[];
  skipped: { headline: string; why: string }[];
  rechecked: { headline: string; what: string }[];
  cost_usd: number;
  error: string | null;
};

const TONE = { good: "Good news", bad: "Bad news", both: "A bit of both" };

export default function NewsDesk({
  stories,
  runs,
  postByItself,
}: {
  stories: DeskStory[];
  runs: DeskRun[];
  postByItself: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState("");
  const [problem, setProblem] = useState("");

  async function move(id: string, status: "live" | "removed") {
    setBusy(id);
    setProblem("");
    const { data } = await getSupabaseBrowser().auth.getSession();
    const response = await fetch("/api/admin-news", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session?.access_token ?? ""}` },
      body: JSON.stringify({ id, status }),
    }).catch(() => null);
    setBusy("");
    if (!response?.ok) return setProblem("That didn't save. Sign in again, then try once more.");
    router.refresh();
  }

  const waiting = stories.filter((s) => s.status === "waiting").sort((a, b) => b.score - a.score);
  const live = stories.filter((s) => s.status === "live");

  return (
    <div className="mt-4 grid gap-10 text-[#00205C]">
      <p className="text-[#55575F]">
        {postByItself
          ? "New stories go on the page by themselves. Take one down here any time."
          : "New stories wait here until you put them on the page."}
      </p>
      {problem && <p role="alert">{problem}</p>}
      <Shelf title={`Waiting (${waiting.length})`} empty="Nothing is waiting." stories={waiting} busy={busy} move={move} />
      <Shelf title={`On the page (${live.length})`} empty="Nothing is on the page." stories={live} busy={busy} move={move} />
      <section>
        <h2 className="text-lg font-semibold">Last runs</h2>
        {!runs.length && <p className="mt-2 text-[#55575F]">It hasn&apos;t run yet.</p>}
        {runs.map((run) => (
          <details key={run.id} className="mt-3 rounded-lg bg-white p-4">
            <summary className="cursor-pointer">
              {new Date(run.ran_at).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}: {run.added.length} new, $
              {Number(run.cost_usd).toFixed(2)}
              {run.error && ", stopped early"}
            </summary>
            <ul className="mt-3 grid gap-1 text-sm text-[#55575F]">
              {run.error && <li>It stopped: {run.error}</li>}
              {run.rechecked.map((r, i) => (
                <li key={`r${i}`}>{r.headline}: {r.what}</li>
              ))}
              {run.skipped.map((s, i) => (
                <li key={`s${i}`}>Left out: {s.headline} ({s.why})</li>
              ))}
            </ul>
          </details>
        ))}
      </section>
    </div>
  );
}

function Shelf({
  title,
  empty,
  stories,
  busy,
  move,
}: {
  title: string;
  empty: string;
  stories: DeskStory[];
  busy: string;
  move: (id: string, status: "live" | "removed") => void;
}) {
  return (
    <section>
      <h2 className="text-lg font-semibold">{title}</h2>
      {!stories.length && <p className="mt-2 text-[#55575F]">{empty}</p>}
      {stories.map((s) => (
        <article key={s.id} className="mt-3 grid gap-2 rounded-lg bg-white p-4">
          <p className="text-sm text-[#55575F]">
            {TONE[s.tone]}, {s.source}, {s.publishedOn}, scored {s.score} out of 100
          </p>
          <h3 className="font-semibold">
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              {s.headline}
            </a>
          </h3>
          <p>{s.excerpt}</p>
          <p>{s.note}</p>
          {s.correction && <p>Corrected: {s.correction}</p>}
          <div className="flex gap-3">
            {s.status === "waiting" && (
              <button
                type="button"
                disabled={busy === s.id}
                onClick={() => move(s.id, "live")}
                className="min-h-11 rounded-full bg-[#35717A] px-5 font-semibold text-white disabled:opacity-60"
              >
                Put it on the page
              </button>
            )}
            <button
              type="button"
              disabled={busy === s.id}
              onClick={() => move(s.id, "removed")}
              className="min-h-11 rounded-full border border-[#35717A] px-5 font-semibold text-[#35717A] disabled:opacity-60"
            >
              {s.status === "waiting" ? "Leave it out" : "Take it down"}
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
