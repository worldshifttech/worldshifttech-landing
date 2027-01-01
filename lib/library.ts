// Every page worth reading, listed once. The Library page, the sitemap and /llms.txt all read this.
// The older pages keep their addresses and their wording, so links and search results still work.

export type Entry = { path: string; title: string; about: string };

export const GUIDES: Entry[] = [
  {
    path: "/hope",
    title: "AI isn't going anywhere, but you can still have hope.",
    about: "The bad, the good, and three small things anyone can try this week.",
  },
  {
    path: "/news",
    title: "AI news, good and bad",
    about: "Short excerpts from reporting I trust, with a link to each full article.",
  },
  {
    path: "/your-team-and-ai",
    title: "Don't replace your team with AI",
    about: "What your team has that AI doesn't, and how to work out how little AI you need.",
  },
];

export const SERVICES: Entry[] = [
  {
    path: "/teams",
    title: "Help for a team, one person at a time",
    about: "You choose who should get help. I meet with each of them and we build a Team Brain you all share.",
  },
  {
    path: "/clickup",
    title: "ClickUp set up so people use it",
    about: "Simple ClickUp workspaces and agents, from a certified ClickUp consultant.",
  },
  {
    path: "/ai-agent-setup",
    title: "AI agents inside ClickUp",
    about: "Agents that answer team questions, turn meeting notes into tasks and sort new requests.",
  },
  {
    path: "/operational-tools",
    title: "Custom tools for operations",
    about: "When the right tool doesn't exist, I build it, or connect the ones you already have.",
  },
  {
    path: "/operational-tools/example",
    title: "An example client dashboard",
    about: "Play a few minutes of someone's day with a tool made for them. Made-up people and numbers.",
  },
];

export const WORK: Entry[] = [
  {
    path: "/case-studies/operations-business-automation-suite",
    title: "A family business that stopped chasing its own paperwork",
    about: "Finance, projects and container tracking connected into one system.",
  },
  {
    path: "/case-studies/agency-onboarding-automation",
    title: "An agency that sets up new clients in minutes",
    about: "A kickoff call turns into a full project workspace, with no retyping.",
  },
  {
    path: "/case-studies/creative-ops-intake-automation",
    title: "A creative team whose requests land in the right place",
    about: "A broken intake process rebuilt so every request arrives complete.",
  },
  {
    path: "/case-studies/creative-studio-triage-agent",
    title: "An AI agent that sorts a studio's requests",
    about: "It reads each creative request and sends it to the right team.",
  },
  {
    path: "/case-studies/nonprofit-donor-retention-automation",
    title: "A nonprofit that catches donors before they leave",
    about: "Cancelled and failed donations start a follow-up on their own.",
  },
  {
    path: "/case-studies/custom-ai-app-build",
    title: "A custom AI app built from scratch",
    about: "An app that remembers its user and shapes itself around them.",
  },
];
