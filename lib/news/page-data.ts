// What the news page shows, from the file or from the database, already in order.

import { site } from "@/lib/site";
import { LIMITS, orderForPage, score } from "./rules";
import { sourceById } from "./sources";
import { liveStories, secondSources } from "./store";
import { STORIES } from "./stories";
import type { Story, Tone } from "./types";

export type PageStory = {
  id: string;
  url: string;
  source: string;
  headline: string;
  author: string;
  date: string;
  tone: Tone;
  excerpt: string;
  note: string;
  correction: string | null;
  also: { source: string; url: string }[];
};

const day = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export async function pageStories(): Promise<PageStory[]> {
  const stories: Story[] = site.news.fromDatabase
    ? await liveStories(LIMITS.onPage)
    : STORIES.filter((s) => s.status === "live").slice(0, LIMITS.onPage);
  const others = site.news.fromDatabase ? await secondSources(stories.map((s) => s.id)) : [];

  const newest = stories.map((s) => s.publishedOn).sort().at(-1) ?? "";
  const scoreOf = (s: Story) => score(s.ratings, sourceById(s.sourceId)?.standing ?? 0, s.publishedOn, newest);

  return orderForPage(stories, scoreOf).map((s) => ({
    id: s.id,
    url: s.url,
    source: sourceById(s.sourceId)?.name ?? s.sourceId,
    headline: s.headline,
    author: s.author,
    date: day.format(new Date(`${s.publishedOn}T00:00:00Z`)),
    tone: s.tone,
    excerpt: s.excerpt,
    note: s.note,
    correction: s.correction ?? null,
    also: others
      .filter((o) => o.duplicateOf === s.id)
      .map((o) => ({ source: sourceById(o.sourceId)?.name ?? o.sourceId, url: o.url })),
  }));
}
