// The news page's rules, checked with no network and no AI. Run: npm run check:news
// What this can't show: how well the real AI chooses and writes. That needs a supervised run with a key.
import assert from "node:assert/strict";
import { test } from "node:test";

const { articleText, correctionIn, parseFeed, robotsAllows, PageError } = await import("../../lib/news/feeds.ts");
const R = await import("../../lib/news/rules.ts");
const { findNews } = await import("../../lib/news/run.ts");
const { SOURCES, belongsTo, sourceById } = await import("../../lib/news/sources.ts");
const { STORIES } = await import("../../lib/news/stories.ts");

const TODAY = "2027-01-04";
const ratings = { evidence: 9, matters: 8, saysWhatIsUnsure: 7 };

/* ---------- the stories on the page ---------- */

test("every story on the page follows the rules", () => {
  const ids = new Set();
  for (const s of STORIES) {
    const source = sourceById(s.sourceId);
    assert.ok(source && belongsTo(source, s.url), s.id);
    assert.ok(R.wordCount(s.excerpt) <= R.LIMITS.excerptWords, `${s.id} excerpt`);
    assert.ok(R.wordCount(s.note) <= 30, `${s.id} note is ${R.wordCount(s.note)} words`);
    assert.ok(!/[—–!]/.test(s.note), `${s.id} note`);
    assert.ok(s.author && s.headline && s.event, s.id);
    assert.equal(R.cleanUrl(s.url).replace("://www.", "://"), R.cleanUrl(s.url));
    assert.ok(R.score(s.ratings, source.standing, s.publishedOn, "2027-01-01") >= R.LIMITS.minScore, `${s.id} score`);
    assert.ok(!ids.has(s.id));
    ids.add(s.id);
  }
  const { good, bad } = R.countTones(STORIES);
  assert.ok(Math.abs(good - bad) <= R.LIMITS.balanceGap);
  for (const s of STORIES) {
    const rest = STORIES.filter((o) => o !== s);
    assert.equal(R.obviousRepeat(s, rest), undefined, `${s.id} repeats another`);
    assert.ok(!rest.some((o) => R.overlap(o.event, s.event) >= 0.75), `${s.id} event repeats`);
  }
});

test("the page never shows three of a kind in a row", () => {
  const scoreOf = (s) => R.score(s.ratings, sourceById(s.sourceId).standing, s.publishedOn, "2027-01-01");
  const order = R.orderForPage(STORIES, scoreOf);
  assert.equal(order.length, STORIES.length);
  for (let i = 2; i < order.length; i += 1) {
    assert.ok(!(order[i].tone === order[i - 1].tone && order[i].tone === order[i - 2].tone));
  }
});

/* ---------- gates ---------- */

const article = "The city tested a chatbot. “It saved us hours,” said Ana Ruiz, who runs the office. Nobody has measured the cost yet.";
const lead = { url: "https://stateline.org/a", sourceId: "stateline", headline: "A city tests a chatbot", author: "Ana B", publishedOn: "2027-01-03", summary: "" };
const draft = { kind: "news", tone: "good", excerpt: "\"It saved us hours,\" said Ana Ruiz, who runs the office.", note: "Nobody has measured the cost yet.", event: "City tests a chatbot", topics: ["work"], ratings };
const gate = (change = {}) => R.gateProblems({ lead, draft, article, today: TODAY, sourceAllowed: true, unsupported: [], ...change });

test("a good story passes, and each miss keeps a story out", () => {
  assert.deepEqual(gate(), []); // straight and curly quotes count as the same words
  assert.match(gate({ draft: { ...draft, excerpt: "It saved us many hours, said Ana Ruiz, who runs the office." } })[0], /word for word/);
  assert.match(gate({ draft: { ...draft, excerpt: article } })[0], /too long/);
  assert.match(gate({ draft: { ...draft, kind: "opinion" } })[0], /not news/);
  assert.match(gate({ lead: { ...lead, publishedOn: "2026-12-01" } })[0], /not recent/);
  assert.match(gate({ lead: { ...lead, publishedOn: "2027-02-01" } })[0], /not recent/);
  assert.match(gate({ lead: { ...lead, author: " " } })[0], /no named author/);
  assert.match(gate({ sourceAllowed: false })[0], /source list/);
  assert.match(gate({ unsupported: ["the city saved money"] })[0], /saved money/);
});

test("the score adds up to 100 at best, and odd ratings can't push it past that", () => {
  assert.equal(R.score({ evidence: 10, matters: 10, saysWhatIsUnsure: 10 }, 20, TODAY, TODAY), 100);
  assert.equal(R.score({ evidence: 99, matters: 99, saysWhatIsUnsure: 99 }, 99, TODAY, TODAY), 100);
  assert.ok(R.score({ evidence: 2, matters: 5, saysWhatIsUnsure: 0 }, 13, TODAY, TODAY) < R.LIMITS.minScore);
});

/* ---------- the same news twice ---------- */

test("one article or one wire story is never added twice", () => {
  const known = [{ url: "https://stateline.org/2026/12/16/story/", headline: "Hackers steal Gemini 4 code, Google says" }];
  const repeat = (url, headline) => R.obviousRepeat({ url, headline }, known);
  assert.ok(repeat("http://www.stateline.org/2026/12/16/story?utm_source=x#top", "Something else entirely here"));
  assert.ok(repeat("https://calmatters.org/x", "Google says hackers steal Gemini 4 code"));
  assert.equal(repeat("https://calmatters.org/y", "Denver schools try AI tutors in math classes"), undefined);
});

/* ---------- balance ---------- */

test("good and bad stay even, and a held story isn't lost", () => {
  const c = (tone, score, n) => ({ tone, score, n });
  const all = [c("good", 95, 1), c("good", 94, 2), c("good", 93, 3), c("bad", 70, 4), c("bad", 40, 5)];
  const { chosen, held } = R.pickBalanced(all, []);
  assert.deepEqual(chosen.map((x) => x.n), [1, 4, 2]);
  assert.deepEqual(held.map((x) => x.n), [3]); // below 60 is dropped, the rest waits
  assert.deepEqual(R.pickBalanced([c("bad", 90, 1)], [{ tone: "bad" }]).chosen, []);
  assert.equal(R.pickBalanced([c("both", 90, 1)], [{ tone: "bad" }, { tone: "bad" }]).chosen.length, 1);
});

/* ---------- feeds and pages ---------- */

test("reads RSS and Atom, and drops links that leave the source's site", () => {
  const rss = `<rss><channel><item><title><![CDATA[AI &#8216;helps&#8217; clerks]]></title><link>https://stateline.org/one/</link><dc:creator><![CDATA[Ana B]]></dc:creator><pubDate>Sun, 03 Jan 2027 10:00:00 +0000</pubDate><description>&lt;p&gt;Short&lt;/p&gt;</description><content:encoded><![CDATA[<p>Full <b>text</b>.</p><script>bad()</script>]]></content:encoded></item>
  <item><title>AI elsewhere</title><link>https://evil.example/one</link><pubDate>Sun, 03 Jan 2027 10:00:00 +0000</pubDate></item></channel></rss>`;
  const [item, ...rest] = parseFeed(rss, sourceById("stateline"));
  assert.equal(rest.length, 0);
  assert.deepEqual(
    [item.headline, item.author, item.publishedOn, item.summary, item.fullText],
    ["AI ‘helps’ clerks", "Ana B", "2027-01-03", "Short", "Full text."],
  );
  const atom = `<feed><entry><title>Bots</title><link rel="alternate" type="text/html" href="https://theconversation.com/bots-1"/><author><name>Nitika G</name></author><published>2027-01-03T01:00:00Z</published><content type="html">&lt;p&gt;Words &amp;amp; more&lt;/p&gt;</content></entry></feed>`;
  const [entry] = parseFeed(atom, sourceById("the-conversation"));
  assert.deepEqual([entry.author, entry.publishedOn, entry.fullText], ["Nitika G", "2027-01-03", "Words & more"]);
});

test("stays out when a site says no", () => {
  assert.equal(robotsAllows("User-agent: *\nDisallow: /wp-admin/\n", "/story"), true);
  assert.equal(robotsAllows("User-agent: *\nDisallow: /\nAllow: /feed", "/story"), false);
  assert.equal(robotsAllows("User-agent: *\nDisallow: /\nAllow: /feed", "/feed/"), true);
  assert.equal(robotsAllows("User-agent: GPTBot\nUser-agent: ClaudeBot\nDisallow: /\n\nUser-agent: *\nDisallow:", "/story"), false);
  assert.equal(robotsAllows("User-agent: *\nDisallow: /*.pdf$", "/a.pdf"), false);
  assert.equal(robotsAllows("User-agent: *\nDisallow: /*.pdf$", "/a.pdfs"), true);
  assert.equal(robotsAllows("", "/story"), true);
});

test("finds the outlet's own correction", () => {
  assert.ok(correctionIn("Text here.\nThis story was updated at 11:50 a.m. on Dec. 23 to correct the name of a group."));
  assert.ok(correctionIn("Correction: An earlier headline was wrong."));
  assert.equal(correctionIn("The teacher corrected the essay by hand.\nThat is correct, she said."), null);
});

/* ---------- a whole run with stand-ins ---------- */

const body = (sentence) => `${sentence} ${"More of the article, with names and numbers. ".repeat(40)}`;
function world({ postByItself = false, known = [], pages = {}, picks, unsupported = [] } = {}) {
  const items = {
    "https://stateline.org/good": ["AI helps clerks answer faster", "good", "Clerks in Ohio now answer letters in a day."],
    "https://calmatters.org/bad": ["AI tool denied claims by mistake", "bad", "The AI tool denied 400 claims by mistake last year."],
    "https://calmatters.org/same": ["Ohio clerks speed up replies with artificial intelligence", "good", "Ohio clerks are replying within one day now."],
  };
  const feed = (host) =>
    `<rss>${Object.entries(items).filter(([u]) => u.includes(host)).map(([u, [t, , s]]) =>
      `<item><title>${t}</title><link>${u}</link><dc:creator>Ana B</dc:creator><pubDate>Sun, 03 Jan 2027 10:00:00 +0000</pubDate><content:encoded><![CDATA[<p>${body(s)}</p>]]></content:encoded></item>`).join("")}</rss>`;
  const rows = known.map((k) => ({ ...k }));
  const logs = [];
  const parts = {
    sources: SOURCES.filter((s) => ["stateline", "calmatters"].includes(s.id)),
    today: TODAY,
    postByItself,
    get: async (url) => {
      if (url.endsWith("/robots.txt")) return "User-agent: *\nDisallow:";
      if (url in pages) {
        if (typeof pages[url] === "number") throw new PageError(pages[url]);
        return pages[url];
      }
      return feed(new URL(url).hostname);
    },
    model: {
      choose: async (leads, have) => (picks ?? ((ls) => ls.map((l, i) => ({ lead: i, sameAs: null, why: "" }))))(leads, have),
      write: async (l) => ({ ...draft, tone: items[l.url][1], excerpt: items[l.url][2], event: items[l.url][0] }),
      check: async () => ({ unsupported }),
      cost: () => 0.25,
    },
    store: {
      recent: async () => rows,
      add: async (s) => (rows.push({ ...s, id: `n${rows.length}` }), rows.at(-1)),
      update: async (id, change) => void Object.assign(rows.find((r) => r.id === id), change),
      log: async (l) => void logs.push(l),
    },
  };
  return { parts, rows, logs };
}

test("with automatic posting off, new stories wait and nothing reaches the page", async () => {
  const { parts, rows, logs } = world();
  const log = await findNews(parts);
  assert.equal(log.error, null);
  assert.ok(rows.length === 3 && rows.every((r) => r.status === "waiting"));
  assert.deepEqual(log.posted, []);
  assert.equal(logs.length, 1);
  assert.equal(log.costUsd, 0.25);
  const again = await findNews(parts); // the next day finds nothing new
  assert.deepEqual([again.added, rows.length], [[], 3]);
});

test("with automatic posting on, the best go up and stay balanced", async () => {
  const { parts, rows } = world({ postByItself: true });
  await findNews(parts);
  assert.ok(Math.abs(R.countTones(rows.filter((r) => r.status === "live")).good - 1) <= 1);
  assert.ok(rows.some((r) => r.status === "live" && r.tone === "bad"));
});

test("the same news from a second outlet is linked, not shown twice", async () => {
  const old = { id: "old", url: "https://stateline.org/good", sourceId: "stateline", headline: "AI helps clerks answer faster", event: "Ohio clerks use AI", excerpt: "x", tone: "good", status: "waiting", publishedOn: "2027-01-02", ratings, score: 80 };
  const { parts, rows } = world({
    known: [old],
    picks: (leads) => leads.map((l, i) => ({ lead: i, sameAs: l.url.endsWith("/same") ? "old" : null, why: "" })),
  });
  await findNews(parts);
  const second = rows.find((r) => r.url.endsWith("/same"));
  assert.deepEqual([second.status, second.duplicateOf], ["duplicate", "old"]);
  assert.equal(rows.filter((r) => r.url.endsWith("/good")).length, 1);
});

test("a claim the article doesn't support keeps the story out, and the reason is kept", async () => {
  const { parts, rows } = world({ unsupported: ["the number is wrong"] });
  const log = await findNews(parts);
  assert.equal(rows.length, 0);
  assert.ok(log.skipped.every((s) => s.why.includes("the number is wrong")));
});

test("a story on the page comes down when its article is gone or its words change, and shows a correction", async () => {
  const live = (id) => ({ id, url: `https://stateline.org/${id}`, sourceId: "stateline", headline: `Old ${id} story`, event: `old ${id}`, excerpt: "These exact words were in the article.", tone: "both", status: "live", publishedOn: "2026-12-30", ratings, score: 80, correction: null });
  const page = (words) => `<html><article><p>${body(words)}</p><p>Correction: A name was fixed.</p></article></html>`;
  const { parts, rows } = world({
    known: [live("gone"), live("changed"), live("fixed"), live("down")],
    pages: {
      "https://stateline.org/gone": 404,
      "https://stateline.org/down": 503,
      "https://stateline.org/changed": page("Those words are different now in the article."),
      "https://stateline.org/fixed": page("These exact words were in the article."),
    },
  });
  await findNews(parts);
  const now = Object.fromEntries(rows.map((r) => [r.id, r]));
  assert.deepEqual([now.gone.status, now.changed.status, now.fixed.status, now.down.status], ["removed", "removed", "live", "live"]);
  assert.match(now.fixed.correction, /A name was fixed/);
});

test("a feed that's down doesn't stop the others, and a failed run is still logged", async () => {
  const { parts, rows } = world({ pages: { [sourceById("stateline").feed]: 500 } });
  const log = await findNews(parts);
  assert.ok(rows.length > 0 && log.skipped.some((s) => s.headline === "Stateline"));
  const broken = world();
  broken.parts.model.choose = async () => { throw new Error("no answer"); };
  assert.equal((await findNews(broken.parts)).error, "no answer");
  assert.equal(broken.logs.length, 1);
});

test("article text leaves out menus and scripts", () => {
  assert.equal(articleText("<nav>Menu</nav><main><article><p>One.</p><script>x</script><p>Two.</p></article></main>"), "One.\nTwo.");
});
