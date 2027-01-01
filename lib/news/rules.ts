// The rules for what gets in, as plain code. No AI runs in this file, so the same story always
// gets the same answer, and scripts/checks/news.test.mjs can prove each rule.

import type { Draft, Lead, Ratings, Story, Tone } from "./types";

export const LIMITS = {
  freshDays: 14, // older news isn't considered
  minScore: 60, // out of 100
  perRun: 3, // new stories added in one run, at most
  onPage: 12, // stories shown on the page
  excerptWords: 45,
  excerptSentences: 2,
  noteWords: 35,
  sameNewsDays: 45, // how far back we look for the same news
  recheckDays: 30, // how long a story on the page keeps being checked for corrections
  balanceGap: 1, // good and bad on the page stay within this many of each other
};

/* ---------- Text ---------- */

// Curly quotes, odd spaces and dashes are the same words typed differently.
export function plain(text: string): string {
  return text
    .normalize("NFKC")
    .replace(/[\u2018\u2019\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201F]/g, '"')
    .replace(/[\u2010-\u2015]/g, "-")
    .replace(/\u00AD|\u200B|\uFEFF/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export const wordCount = (text: string) => plain(text).split(" ").filter(Boolean).length;

const sentenceCount = (text: string) => (plain(text).match(/[.!?]["')\]]*(\s|$)/g) ?? []).length || 1;

// The excerpt has to be in the article exactly as written. A single changed word fails.
export function isWordForWord(excerpt: string, article: string): boolean {
  const wanted = plain(excerpt);
  return wanted.length > 20 && plain(article).includes(wanted);
}

/* ---------- Gates: one miss and the story stays out ---------- */

export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

export function gateProblems(input: {
  lead: Lead;
  draft: Draft;
  article: string;
  today: string;
  sourceAllowed: boolean;
  unsupported: string[]; // claims the checker couldn't find in the article
}): string[] {
  const { lead, draft, article, today, sourceAllowed, unsupported } = input;
  const problems: string[] = [];
  const age = daysBetween(lead.publishedOn, today);

  if (!sourceAllowed) problems.push("not on the source list");
  if (!(age >= 0 && age <= LIMITS.freshDays)) problems.push("not recent");
  if (!lead.author.trim()) problems.push("no named author or institution");
  if (draft.kind !== "news") problems.push(`not news (${draft.kind})`);
  if (!isWordForWord(draft.excerpt, article)) problems.push("excerpt isn't word for word in the article");
  if (wordCount(draft.excerpt) > LIMITS.excerptWords || sentenceCount(draft.excerpt) > LIMITS.excerptSentences) {
    problems.push("excerpt is too long");
  }
  if (!draft.note.trim()) problems.push("nothing said about what isn't settled or what could help");
  if (wordCount(draft.note) > LIMITS.noteWords) problems.push("our own line is too long");
  if (unsupported.length) problems.push(`not supported by the article: ${unsupported.join("; ")}`);
  return problems;
}

/* ---------- Score out of 100 ---------- */

const clamp = (value: number, top = 10) => Math.min(top, Math.max(0, Number.isFinite(value) ? value : 0));

export function freshness(publishedOn: string, today: string): number {
  const age = Math.max(0, daysBetween(publishedOn, today));
  if (age <= 2) return 15;
  return Math.max(0, Math.round(15 * (1 - (age - 2) / LIMITS.freshDays)));
}

// Evidence 30, the source's standing 20, how much it matters to visitors 25, fresh 15, honest about limits 10.
export function score(ratings: Ratings, sourceStanding: number, publishedOn: string, today: string): number {
  return Math.round(
    clamp(ratings.evidence) * 3 +
      clamp(sourceStanding, 20) +
      clamp(ratings.matters) * 2.5 +
      freshness(publishedOn, today) +
      clamp(ratings.saysWhatIsUnsure),
  );
}

/* ---------- The same news twice ---------- */

// The address we link to: the outlet's own, without tracking tags.
export function linkUrl(raw: string): string {
  const url = new URL(raw);
  url.hash = "";
  url.search = "";
  return url.toString();
}

// The same address however it was written. Only for comparing, never for linking.
export function cleanUrl(raw: string): string {
  const url = new URL(raw);
  url.hash = "";
  url.search = "";
  url.protocol = "https:";
  url.hostname = url.hostname.toLowerCase().replace(/^www\./, "");
  return url.toString().replace(/\/$/, "");
}

const SMALL = new Set(
  "a an and are as at be but by for from has have how in into is it its new of on or over s says that the their this to us was were what when who why will with you your ai artificial intelligence".split(" "),
);

function keyWords(text: string): Set<string> {
  const words = plain(text).toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(" ");
  return new Set(words.filter((w) => w.length > 1 && !SMALL.has(w)).map((w) => w.replace(/(ing|ed|es|s)$/, "")));
}

export function overlap(a: string, b: string): number {
  const one = keyWords(a);
  const two = keyWords(b);
  if (!one.size || !two.size) return 0;
  const shared = [...one].filter((w) => two.has(w)).length;
  return shared / Math.min(one.size, two.size);
}

// Catches the easy repeats: the same address, and one wire story carried by two outlets.
// Two outlets telling the same news in different words needs reading, so the model is asked about those (model.ts).
export function obviousRepeat<T extends Pick<Story, "url" | "headline">>(
  lead: Pick<Lead, "url" | "headline">,
  known: T[],
): T | undefined {
  const url = cleanUrl(lead.url);
  return known.find((story) => cleanUrl(story.url) === url || overlap(story.headline, lead.headline) >= 0.75);
}

/* ---------- Good and bad stay balanced ---------- */

export function countTones(stories: Pick<Story, "tone">[]): Record<Tone, number> {
  const counts: Record<Tone, number> = { good: 0, bad: 0, both: 0 };
  for (const story of stories) counts[story.tone] += 1;
  return counts;
}

// Picks the best stories without letting good or bad pull ahead. A story that would tip the page is held
// for a later run, when its opposite has turned up. It isn't thrown away.
export function pickBalanced<T extends { tone: Tone; score: number }>(
  candidates: T[],
  onPage: Pick<Story, "tone">[],
  limit = LIMITS.perRun,
): { chosen: T[]; held: T[] } {
  const counts = countTones(onPage);
  const chosen: T[] = [];
  let rest = [...candidates].filter((c) => c.score >= LIMITS.minScore).sort((a, b) => b.score - a.score);

  while (chosen.length < limit) {
    const next = rest.find((c) => {
      if (c.tone === "both") return true;
      const other = c.tone === "good" ? "bad" : "good";
      return counts[c.tone] + 1 - counts[other] <= LIMITS.balanceGap;
    });
    if (!next) break;
    chosen.push(next);
    counts[next.tone] += 1;
    rest = rest.filter((c) => c !== next);
  }
  return { chosen, held: rest };
}

// Newest first, with the strongest recent story on top and never more than two of one kind in a row.
export function orderForPage<T extends Pick<Story, "tone" | "publishedOn" | "id">>(
  stories: T[],
  scoreOf: (story: T) => number,
): T[] {
  const rest = [...stories].sort(
    (a, b) => b.publishedOn.localeCompare(a.publishedOn) || scoreOf(b) - scoreOf(a) || a.id.localeCompare(b.id),
  );
  if (rest.length < 2) return rest;

  const newest = rest[0].publishedOn;
  const lead = rest
    .filter((s) => daysBetween(s.publishedOn, newest) <= 7)
    .reduce((best, s) => (scoreOf(s) > scoreOf(best) ? s : best));
  const ordered = [lead];
  rest.splice(rest.indexOf(lead), 1);

  while (rest.length) {
    const [a, b] = ordered.slice(-2);
    const tooMany = b && a.tone === b.tone ? a.tone : null;
    const index = tooMany ? rest.findIndex((s) => s.tone !== tooMany) : 0;
    ordered.push(...rest.splice(Math.max(0, index), 1));
  }
  return ordered;
}
