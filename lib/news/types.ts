// What a news story is, in one place. Nothing here runs; it only names the shapes.

export type Tone = "good" | "bad" | "both";

export type Status =
  | "waiting" // found and checked, not on the page
  | "live" // on the page
  | "duplicate" // the same news as another story, linked to it
  | "removed"; // taken down

// Each part is out of 10. rules.ts turns them into the score out of 100.
export type Ratings = {
  evidence: number; // named people, documents, data or a published study, rather than claims
  matters: number; // how much it matters to people at work, at home or in a small to mid-size company
  saysWhatIsUnsure: number; // does the article itself say what isn't known yet
};

export type Story = {
  id: string;
  url: string;
  sourceId: string;
  headline: string; // the outlet's own headline, never reworded
  author: string;
  publishedOn: string; // YYYY-MM-DD
  tone: Tone;
  excerpt: string; // word for word from the article
  note: string; // one sentence of our own: what isn't settled, or what could help
  event: string; // what happened, in a few plain words. Used to spot the same news twice
  topics: string[];
  ratings: Ratings;
  status: Status;
  duplicateOf?: string | null;
  correction?: string | null; // shown on the page when the outlet corrected the story
};

// What a feed gives us before anything has been read.
export type Lead = {
  url: string;
  sourceId: string;
  headline: string;
  author: string;
  publishedOn: string;
  summary: string;
};

// What the writer returns after reading an article.
export type Draft = Pick<Story, "tone" | "excerpt" | "note" | "event" | "topics" | "ratings"> & {
  kind: "news" | "opinion" | "sponsored" | "other";
};
