import { type Entry, GUIDES, SERVICES, WORK } from "@/lib/library";
import { PITCH, site } from "@/lib/site";

// A plain-text version of the Library for AI assistants that look for one.
export const dynamic = "force-static";

const list = (entries: Entry[]) =>
  entries.map((entry) => `- [${entry.title}](${site.url}${entry.path}): ${entry.about}`).join("\n");

export function GET() {
  const text = `# World Shift Technologies

> Drew Griffiths teaches people and teams to work with AI, one-on-one, from Denver, Colorado.

In Drew's words: "${PITCH}"

What Drew sets up: a personal AI assistant, a Team Brain (one place where a team's work, how-tos and decisions live, so people and their AI can both find them), and small custom apps and connections between tools.

Reach Drew: text ${site.phoneShown}, email ${site.email}, or LinkedIn ${site.linkedin}

## To read
${list(GUIDES)}

## Ways Drew can help
${list(SERVICES)}

## Work examples
${list(WORK)}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
