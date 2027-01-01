import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/app/components/site/SiteShell";
import StartConversation from "@/app/components/site/StartConversation";
import { type Entry, GUIDES, SERVICES, WORK } from "@/lib/library";

export const metadata: Metadata = {
  title: "Library | World Shift Technologies",
  description:
    "Every guide, service page and work example from Drew Griffiths at World Shift Technologies, in one place: AI, ClickUp, custom tools and teams.",
  alternates: { canonical: "/library" },
};

const SECTIONS: { id: string; title: string; entries: Entry[] }[] = [
  { id: "read", title: "To read", entries: GUIDES },
  { id: "help", title: "Ways I can help", entries: SERVICES },
  { id: "work", title: "Work I've done", entries: WORK },
];

export default function LibraryPage() {
  return (
    <SiteShell hello="Hi Drew, I was reading through your library. This is ">
      <section className="ws-lead">
        <div className="ws-wrap ws-stack">
          <h1>The library</h1>
          <p>
            I&apos;m Drew Griffiths. World Shift Technologies is my business in Denver, Colorado. I
            help teams build good AI practices, with a human-first approach, and I build small tools.
            My guides, services and examples of my work are all here.
          </p>
        </div>
      </section>
      <div className="ws-white">
        <div className="ws-wrap ws-shelves">
          {SECTIONS.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              <ul>
                {section.entries.map((entry) => (
                  <li key={entry.path}>
                    <Link href={entry.path}>{entry.title}</Link>
                    <p>{entry.about}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <StartConversation />
    </SiteShell>
  );
}
