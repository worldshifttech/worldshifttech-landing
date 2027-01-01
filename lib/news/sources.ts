// The only places stories can come from. Each one was picked because it does its own reporting or research,
// puts a name to it, corrects itself in public, and allows its work to be shared with credit.
// Sharing pages and feeds were read on January 1, 2027. Read them again before adding or changing one.

export type Source = {
  id: string;
  name: string;
  home: string;
  hosts: string[]; // the only addresses we'll open for this source
  feed: string;
  standing: number; // out of 20, part of a story's score
  why: string; // shown on the page
  sharing: string; // what their own page allows
  sharingUrl: string;
};

export const SOURCES: Source[] = [
  {
    id: "colorado-newsline",
    name: "Colorado Newsline",
    home: "https://coloradonewsline.com",
    hosts: ["coloradonewsline.com"],
    feed: "https://coloradonewsline.com/feed/localFeed/",
    standing: 18,
    why: "A Denver newsroom, part of a national nonprofit that covers state government.",
    sharing: "CC BY-NC-ND 4.0, with credit and a link",
    sharingUrl: "https://coloradonewsline.com/republishing-guidelines/",
  },
  {
    id: "stateline",
    name: "Stateline",
    home: "https://stateline.org",
    hosts: ["stateline.org"],
    feed: "https://stateline.org/feed/localFeed/",
    standing: 18,
    why: "Nonprofit reporters who follow what state governments do, all over the country.",
    sharing: "CC BY-NC-ND 4.0, with credit and a link",
    sharingUrl: "https://stateline.org/republishing-guidelines/",
  },
  {
    id: "calmatters",
    name: "CalMatters",
    home: "https://calmatters.org",
    hosts: ["calmatters.org"],
    feed: "https://calmatters.org/feed/",
    standing: 18,
    why: "A nonpartisan nonprofit newsroom in California, where a lot of AI law starts.",
    sharing: "Free to republish with credit",
    sharingUrl: "https://calmatters.org/about/republish/",
  },
  {
    id: "propublica",
    name: "ProPublica",
    home: "https://www.propublica.org",
    hosts: ["propublica.org"],
    feed: "https://www.propublica.org/feeds/propublica/main",
    standing: 20,
    why: "Nonprofit investigations built on records and named people.",
    sharing: "CC BY-NC-ND 3.0, one story at a time, never in bulk",
    sharingUrl: "https://www.propublica.org/steal-our-stories",
  },
  {
    id: "kff-health-news",
    name: "KFF Health News",
    home: "https://kffhealthnews.org",
    hosts: ["kffhealthnews.org"],
    feed: "https://kffhealthnews.org/feed/",
    standing: 19,
    why: "A nonprofit newsroom that covers health care and what it costs people.",
    sharing: "CC BY-NC-ND 4.0, with credit and a link",
    sharingUrl: "https://kffhealthnews.org/syndication/",
  },
  {
    id: "chalkbeat",
    name: "Chalkbeat",
    home: "https://www.chalkbeat.org",
    hosts: ["chalkbeat.org"],
    feed: "https://www.chalkbeat.org/arc/outboundfeeds/rss/",
    standing: 18,
    why: "Nonprofit reporters who cover schools from inside the cities they live in.",
    sharing: "CC BY-NC-ND 4.0, with credit and a link",
    sharingUrl: "https://www.chalkbeat.org/pages/republishing/",
  },
  {
    id: "hechinger",
    name: "The Hechinger Report",
    home: "https://hechingerreport.org",
    hosts: ["hechingerreport.org"],
    feed: "https://hechingerreport.org/feed/",
    standing: 18,
    why: "A nonprofit newsroom that looks at what works in education and what doesn't.",
    sharing: "CC BY-NC-ND 4.0, with credit and a link",
    sharingUrl: "https://hechingerreport.org/use-our-stories/",
  },
  {
    id: "the-conversation",
    name: "The Conversation",
    home: "https://theconversation.com/us",
    hosts: ["theconversation.com"],
    feed: "https://theconversation.com/us/technology/articles.atom",
    standing: 16,
    why: "Researchers write about the field they work in, and say who pays them.",
    sharing: "CC BY-ND. Short excerpts are welcome with credit and a link",
    sharingUrl: "https://theconversation.com/us/republishing-guidelines",
  },
  {
    id: "mongabay",
    name: "Mongabay",
    home: "https://news.mongabay.com",
    hosts: ["news.mongabay.com"],
    feed: "https://news.mongabay.com/feed/",
    standing: 17,
    why: "Nonprofit reporting on nature and the people who live close to it.",
    sharing: "CC BY-ND 4.0, with credit and a link",
    sharingUrl: "https://news.mongabay.com/copyright/creative-commons/",
  },
  {
    id: "mit-news",
    name: "MIT News",
    home: "https://news.mit.edu",
    hosts: ["news.mit.edu"],
    feed: "https://news.mit.edu/topic/mitartificial-intelligence2-rss.xml",
    standing: 13,
    why: "The university writing about its own research, so I always say what hasn't been proven yet.",
    sharing: "Free to republish with credit to MIT News and a link",
    sharingUrl: "https://news.mit.edu/terms-of-use",
  },
  {
    id: "nist",
    name: "NIST",
    home: "https://www.nist.gov",
    hosts: ["nist.gov"],
    feed: "https://www.nist.gov/news-events/news/rss.xml",
    standing: 17,
    why: "The US government's measurement lab, which tests how AI behaves and sets standards for it.",
    sharing: "US government work, free to use with credit",
    sharingUrl: "https://www.nist.gov/open/copyright-fair-use-and-licensing-statements-srd-data-software-and-technical-series-publications",
  },
];

export const sourceById = (id: string) => SOURCES.find((source) => source.id === id);

// True only for a secure address that belongs to the source itself.
export function belongsTo(source: Source, address: string): boolean {
  try {
    const url = new URL(address);
    const host = url.hostname.toLowerCase();
    return url.protocol === "https:" && source.hosts.some((h) => host === h || host.endsWith(`.${h}`));
  } catch {
    return false;
  }
}
