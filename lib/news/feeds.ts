// Reads the sources' feeds and articles. Plain code, no AI.
// It says who it is, follows each site's robots.txt, and only opens addresses on the source's own site.

import { plain } from "./rules";
import { belongsTo, type Source } from "./sources";
import type { Lead } from "./types";

const AGENT = "WorldShiftNews/1.0 (+https://worldshifttech.com/news)";
const MAX_BYTES = 3_000_000;

export type Fetcher = (url: string, source: Source) => Promise<string>;

// Follows redirects by hand, so a link can never lead off the source's own site.
export const fetchText: Fetcher = async (url, source) => {
  let address = url;
  for (let hop = 0; hop < 4; hop += 1) {
    if (!belongsTo(source, address)) throw new Error("address isn't on the source's own site");
    const response = await fetch(address, {
      headers: { "User-Agent": AGENT, Accept: "text/html,application/xml,text/plain;q=0.9" },
      redirect: "manual",
      signal: AbortSignal.timeout(20_000),
      cache: "no-store",
    });
    const next = response.headers.get("location");
    if (response.status >= 300 && response.status < 400 && next) {
      address = new URL(next, address).toString();
      continue;
    }
    if (!response.ok) throw new PageError(response.status);
    const text = await response.text();
    if (text.length > MAX_BYTES) throw new Error("page is too large");
    return text;
  }
  throw new Error("too many redirects");
};

export class PageError extends Error {
  status: number;
  constructor(status: number) {
    super(`page answered ${status}`);
    this.status = status;
  }
}

/* ---------- robots.txt ---------- */

// A site can turn away every reader, ours by name, or AI readers. Any of the three means we don't read it.
const NAMES = ["worldshiftnews", "claude-user", "claudebot"];

export function robotsAllows(robots: string, path: string): boolean {
  const groups: { agents: string[]; rules: { allow: boolean; path: string }[] }[] = [];
  let open = false;
  for (const raw of robots.split(/\r?\n/)) {
    const [key, ...rest] = raw.replace(/#.*/, "").split(":");
    const name = key.trim().toLowerCase();
    const value = rest.join(":").trim();
    if (name === "user-agent") {
      if (!open) groups.push({ agents: [], rules: [] });
      groups[groups.length - 1].agents.push(value.toLowerCase());
      open = true;
    } else if (name === "allow" || name === "disallow") {
      open = false;
      if (groups.length && value) groups[groups.length - 1].rules.push({ allow: name === "allow", path: value });
    }
  }

  const blocked = (agent: string) => {
    const rules = groups.filter((g) => g.agents.includes(agent)).flatMap((g) => g.rules);
    const match = rules
      .filter((rule) => pathMatches(rule.path, path))
      .sort((a, b) => b.path.length - a.path.length || Number(b.allow) - Number(a.allow))[0];
    return match ? !match.allow : false;
  };
  // Our own name wins over the general rules, as the standard says; the AI names only ever add a no.
  const general = groups.some((g) => g.agents.includes(NAMES[0])) ? blocked(NAMES[0]) : blocked("*");
  return !general && !NAMES.slice(1).some(blocked);
}

function pathMatches(rule: string, path: string): boolean {
  const pattern = rule
    .replace(/[.+?^{}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*")
    .replace(/\$(?!$)/g, "\\$");
  return new RegExp(`^${pattern}`).test(path);
}

export async function mayRead(url: string, source: Source, get: Fetcher): Promise<boolean> {
  const { origin, pathname } = new URL(url);
  try {
    return robotsAllows(await get(`${origin}/robots.txt`, source), pathname);
  } catch (error) {
    // No robots.txt means nothing is off limits. Anything else, we stay out this time.
    return error instanceof PageError && error.status === 404;
  }
}

/* ---------- Feeds (RSS and Atom) ---------- */

const NAMED: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", mdash: "—", ndash: "–",
  lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", hellip: "…",
};

export function decode(text: string): string {
  return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (whole, code: string) => {
    if (code[0] !== "#") return NAMED[code.toLowerCase()] ?? whole;
    const point = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : whole;
  });
}

export function htmlToText(html: string): string {
  return decode(
    html
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<(script|style|noscript|svg|figure|aside|nav|footer|form|iframe)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<\/(p|h\d|li|blockquote|div|section)>|<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, ""),
  )
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
}

function field(block: string, ...names: string[]): string {
  for (const name of names) {
    const match = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"));
    if (match) return match[1].replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, "").trim();
  }
  return "";
}

export type FeedItem = Lead & { fullText: string };

export function parseFeed(xml: string, source: Source): FeedItem[] {
  const blocks = xml.match(/<(item|entry)[\s>][\s\S]*?<\/\1>/gi) ?? [];
  return blocks.flatMap((block) => {
    const href =
      block.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/i)?.[1] ??
      block.match(/<link[^>]*href="([^"]+)"/i)?.[1] ??
      field(block, "link");
    const url = decode(href).trim();
    const when = new Date(field(block, "pubDate", "published", "dc:date", "updated"));
    if (!belongsTo(source, url) || Number.isNaN(when.getTime())) return [];

    const author = field(block, "dc:creator") || field(block.match(/<author>[\s\S]*?<\/author>/i)?.[0] ?? "", "name");
    const body = field(block, "content:encoded", "content");
    // Some feeds send the article as escaped HTML, so it's decoded before the tags come off.
    const html = /<p[\s>]/i.test(body) ? body : decode(body);
    return [
      {
        url,
        sourceId: source.id,
        headline: plainHeadline(field(block, "title")),
        author: htmlToText(decode(author)).replace(/\n/g, ", ") || "",
        publishedOn: when.toISOString().slice(0, 10),
        summary: htmlToText(decode(field(block, "description", "summary"))).slice(0, 400),
        fullText: htmlToText(html),
      },
    ];
  });
}

const plainHeadline = (title: string) => htmlToText(decode(title)).replace(/\n/g, " ");

const ABOUT_AI = /\b(a\.?i\.?|artificial intelligence|machine learning|chatbots?|chatgpt|claude|gemini|deepfakes?|data cent(er|re)s?|generative|algorithms?|large language models?)\b/i;

export const mentionsAi = (item: Lead) => ABOUT_AI.test(`${item.headline} ${item.summary}`);

/* ---------- One article ---------- */

export function articleText(html: string): string {
  const pieces = [...html.matchAll(/<(article|main)\b[\s\S]*?<\/\1>/gi)].map((m) => htmlToText(m[0]));
  return pieces.sort((a, b) => b.length - a.length)[0] ?? htmlToText(html);
}

const CORRECTION =
  /^\W*(editor'?s note: )?(correction|corrected|clarification)\b|\b(story|article|post) (was|has been) (updated|corrected)\b.*\bcorrect|\bearlier version of this (story|article)\b/i;

// A note like "Correction: an earlier version said..." in the article.
export function correctionIn(text: string): string | null {
  const line = text.split("\n").find((l) => CORRECTION.test(plain(l)));
  return line ? line.slice(0, 400) : null;
}
