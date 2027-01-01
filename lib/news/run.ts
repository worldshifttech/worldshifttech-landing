// One run of the news finder: read the feeds, choose, read each article, write, check, score, save.
// Everything it touches is passed in, so the checks can run it with stand-ins and no network.

import { articleText, correctionIn, type FeedItem, type Fetcher, htmlToText, mayRead, mentionsAi, PageError, parseFeed } from "./feeds";
import type { Model } from "./model";
import { cleanUrl, daysBetween, gateProblems, isWordForWord, LIMITS, obviousRepeat, overlap, pickBalanced, score } from "./rules";
import { type Source } from "./sources";
import type { Draft, Story } from "./types";

export type NewStory = Omit<Story, "id"> & { score: number };
export type SavedStory = Story & { score: number };

export type Store = {
  recent(days: number): Promise<SavedStory[]>; // every status, so nothing comes back after it was taken down
  add(story: NewStory): Promise<SavedStory>;
  update(id: string, change: Partial<Pick<Story, "status" | "duplicateOf" | "correction">>): Promise<void>;
  log(run: RunLog): Promise<void>;
};

export type RunLog = {
  ranOn: string;
  found: number;
  read: number;
  added: string[];
  posted: string[];
  skipped: { headline: string; why: string }[];
  rechecked: { headline: string; what: string }[];
  costUsd: number;
  error: string | null;
};

export type Parts = {
  sources: Source[];
  get: Fetcher;
  model: Model;
  store: Store;
  today: string;
  postByItself: boolean;
};

const message = (error: unknown) => (error instanceof Error ? error.message : String(error));

export async function findNews(parts: Parts): Promise<RunLog> {
  const { sources, get, model, store, today, postByItself } = parts;
  const log: RunLog = {
    ranOn: today, found: 0, read: 0, added: [], posted: [], skipped: [], rechecked: [], costUsd: 0, error: null,
  };
  const skip = (headline: string, why: string) => log.skipped.push({ headline, why });

  try {
    const known = await store.recent(LIMITS.sameNewsDays);
    await recheck(parts, known, log);

    // 1. Read the feeds. One feed being down never stops the others.
    const allowed = new Map<string, Source>();
    const feeds = await Promise.all(
      sources.map(async (source): Promise<FeedItem[]> => {
        try {
          if (!(await mayRead(source.feed, source, get))) throw new Error("the site asks not to be read this way");
          allowed.set(source.id, source);
          return parseFeed(await get(source.feed, source), source);
        } catch (error) {
          skip(source.name, message(error));
          return [];
        }
      }),
    );

    // 2. Keep recent AI stories we don't already have.
    const leads: FeedItem[] = [];
    for (const item of feeds.flat()) {
      const age = daysBetween(item.publishedOn, today);
      if (age < 0 || age > LIMITS.freshDays || !mentionsAi(item)) continue;
      log.found += 1;
      if (obviousRepeat(item, known)) skip(item.headline, "already have it");
      else if (obviousRepeat(item, leads)) skip(item.headline, "another outlet has the same story today");
      else leads.push(item);
    }
    if (!leads.length) return log;

    // 3. Choose what to read in full.
    const picks = (await model.choose(leads, known)).filter((p) => leads[p.lead]).slice(0, 6);

    // 4. Read, write and check each one. A story that fails anything is skipped, with the reason kept.
    const ready = await Promise.all(
      picks.map(async (pick) => {
        const lead = leads[pick.lead];
        const source = allowed.get(lead.sourceId);
        try {
          if (!source) throw new Error("not on the source list");
          const article = await readArticle(lead, source, get);
          log.read += 1;
          const draft = await model.write(lead, article);
          const { unsupported } = await model.check(draft, article);
          const problems = gateProblems({ lead, draft, article, today, sourceAllowed: true, unsupported });
          if (problems.length) throw new Error(problems.join("; "));
          const points = score(draft.ratings, source.standing, lead.publishedOn, today);
          if (points < LIMITS.minScore) throw new Error(`scored ${points}, below ${LIMITS.minScore}`);
          return { story: toStory(lead, draft, article, points), sameAs: pick.sameAs };
        } catch (error) {
          skip(lead.headline, message(error));
          return null;
        }
      }),
    );

    // 5. Save, best first. The same news is stored once and linked, so it never shows twice.
    const saved: SavedStory[] = [];
    const good = ready.filter((r) => r !== null).sort((a, b) => b.story.score - a.story.score);
    for (const { story, sameAs } of good) {
      const everything = [...known, ...saved];
      const twin =
        everything.find((s) => s.id === sameAs) ?? everything.find((s) => overlap(s.event, story.event) >= 0.75);
      const original = twin?.status === "duplicate" ? twin.duplicateOf : twin?.id;
      const entry = await store.add(twin ? { ...story, status: "duplicate", duplicateOf: original } : story);
      saved.push(entry);
      if (twin) skip(story.headline, "the same news from another outlet, kept as a second source");
      else log.added.push(story.headline);
    }

    // 6. Put the best on the page, only when automatic posting is switched on.
    if (postByItself) {
      const everything = [...known, ...saved];
      const onPage = everything
        .filter((s) => s.status === "live")
        .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn))
        .slice(0, LIMITS.onPage);
      const waiting = everything.filter(
        (s) => s.status === "waiting" && !s.correction && daysBetween(s.publishedOn, today) <= LIMITS.freshDays,
      );
      for (const story of pickBalanced(waiting, onPage).chosen) {
        await store.update(story.id, { status: "live" });
        log.posted.push(story.headline);
      }
    }
  } catch (error) {
    log.error = message(error);
  } finally {
    log.costUsd = Math.round(model.cost() * 10_000) / 10_000;
    await store.log(log);
  }
  return log;
}

async function readArticle(lead: FeedItem, source: Source, get: Fetcher): Promise<string> {
  if (lead.fullText.length > 1_500) return lead.fullText;
  if (!(await mayRead(lead.url, source, get))) throw new Error("the site asks not to be read this way");
  const article = articleText(await get(lead.url, source));
  if (article.length < 800) throw new Error("couldn't read the whole article");
  return article;
}

function toStory(lead: FeedItem, draft: Draft, article: string, points: number): NewStory {
  return {
    url: cleanUrl(lead.url),
    sourceId: lead.sourceId,
    headline: lead.headline,
    author: lead.author,
    publishedOn: lead.publishedOn,
    tone: draft.tone,
    excerpt: draft.excerpt.trim(),
    note: draft.note.trim(),
    event: draft.event.trim(),
    topics: draft.topics.slice(0, 3),
    ratings: draft.ratings,
    status: "waiting",
    duplicateOf: null,
    correction: correctionIn(article),
    score: points,
  };
}

// Goes back to the stories on the page. If the article is gone, or the words we quoted have changed, the story
// comes off until someone has looked. If the outlet added a correction, that shows with the story.
async function recheck({ sources, get, store, today }: Parts, known: SavedStory[], log: RunLog): Promise<void> {
  const due = known.filter((s) => s.status === "live" && daysBetween(s.publishedOn, today) <= LIMITS.recheckDays);
  await Promise.all(
    due.map(async (story) => {
      const source = sources.find((s) => s.id === story.sourceId);
      const say = (what: string) => log.rechecked.push({ headline: story.headline, what });
      try {
        if (!source) {
          await takeDown(story, "its source is no longer on the list");
          return;
        }
        if (!(await mayRead(story.url, source, get))) return say("the site asks not to be read this way, left as it is");
        const html = await get(story.url, source);
        const article = articleText(html);
        if (article.length < 800) return say("couldn't read it this time, left as it is");
        const there = isWordForWord(story.excerpt, article) || isWordForWord(story.excerpt, htmlToText(html));
        if (!there) return await takeDown(story, "the words we quoted have changed");
        const correction = correctionIn(article);
        if (correction && correction !== story.correction) {
          story.correction = correction;
          await store.update(story.id, { correction });
          say("the outlet added a correction, now shown");
        }
      } catch (error) {
        if (error instanceof PageError && [404, 410].includes(error.status)) await takeDown(story, "the article is gone");
        else say(`couldn't check it: ${message(error)}`);
      }

      async function takeDown(s: SavedStory, why: string) {
        s.status = "removed";
        await store.update(s.id, { status: "removed" });
        say(`taken down: ${why}`);
      }
    }),
  );
}
