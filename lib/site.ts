// The public site's settings in one place. Change a value here and every page follows.

// Everything outside the live site (a branch preview, a local run) counts as a draft.
// The starter file still waits on Drew, so it shows in a draft and stays hidden on the live site.
export const isDraft = process.env.VERCEL_ENV !== "production";

// No phone number anywhere in this file or on the site (Drew, Dec 31, 2026). This repository is public.
export const site = {
  url: "https://worldshifttech.com",
  email: "drew@worldshifttech.com",
  calendar: "https://calendly.com/fractionalbusinesscompanion/wst",
  mysticArtificer: "https://mysticartificer.com",

  // Checked Dec 30, 2026 while signed in as Drew: "Founder at World Shift Technologies".
  // The older address, /in/worldshifttech, no longer exists.
  linkedin: "https://www.linkedin.com/in/drew-griffiths-460747410",

  // Waits on Drew: is the wording final? Put the PDF in /public, set the path, then set confirmed.
  // This repository is public, so the file goes in only once Drew is happy with it.
  starterFile: {
    path: "/drew-griffiths-starter-file.pdf",
    confirmed: false,
  },

  // Waits on Drew: does part of every project still go away, and to whom?
  // Write one sentence and it shows in the footer. Empty means nothing shows, in a draft too.
  giving: "",

  // The AI news page (lib/news). Both switches wait on Drew's yes.
  news: {
    // false: the page shows the stories in lib/news/stories.ts. true: it reads the news tables in Supabase,
    // once supabase/news.sql has been run.
    fromDatabase: false,
    // false: new stories wait in /admin/news until someone puts them on the page. true: the best go up by themselves.
    postByItself: false,
  },
};

export const showStarterFile = site.starterFile.confirmed || isDraft;

// The settled pitch, in Drew's words (Dec 29, 2026). Do not reword it.
export const PITCH =
  "I sit down with people one-on-one and help them set up their own AI assistant, like a coworker that knows how they work. It's not there to automate anyone out. Sometimes that's one person, and sometimes it's a whole team, one at a time.";
