import { createServerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminNav from "@/app/admin/AdminNav";
import { LIMITS } from "@/lib/news/rules";
import { sourceById } from "@/lib/news/sources";
import { newsStore } from "@/lib/news/store";
import { site } from "@/lib/site";
import { getSupabase } from "@/lib/supabase";
import NewsDesk, { type DeskRun, type DeskStory } from "./NewsDesk";

const ADMIN_EMAIL = "drew@worldshifttech.com";

// Stories the finder brought in: put one on the page, or take one down. Session 94.
export default async function AdminNewsPage() {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll: () => cookieStore.getAll(), setAll: () => {} } },
  );
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user?.email !== ADMIN_EMAIL) redirect("/admin/login");

  let stories: DeskStory[] = [];
  let runs: DeskRun[] = [];
  if (site.news.fromDatabase) {
    stories = (await newsStore.recent(LIMITS.sameNewsDays))
      .filter((s) => s.status === "waiting" || s.status === "live")
      .map((s) => ({ ...s, source: sourceById(s.sourceId)?.name ?? s.sourceId }));
    const { data } = await getSupabase()
      .from("news_runs")
      .select("id, ran_at, found, read, added, posted, skipped, rechecked, cost_usd, error")
      .order("ran_at", { ascending: false })
      .limit(10);
    runs = (data ?? []) as DeskRun[];
  }

  return (
    <div className="min-h-screen bg-[#F4F2EE]">
      <AdminNav active="news" />
      <main className="mx-auto max-w-4xl px-6 py-10">
        <h1 className="text-2xl font-semibold text-[#00205C]">AI news</h1>
        {site.news.fromDatabase ? (
          <NewsDesk stories={stories} runs={runs} postByItself={site.news.postByItself} />
        ) : (
          <p className="mt-4 text-[#55575F]">
            The news finder isn&apos;t switched on yet. The page shows the stories in the code until it is.
          </p>
        )}
      </main>
    </div>
  );
}
