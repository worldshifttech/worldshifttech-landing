import type { Metadata } from "next";
import EmailLink from "@/app/components/site/EmailLink";
import SiteShell from "@/app/components/site/SiteShell";
import StartConversation from "@/app/components/site/StartConversation";
import { pageStories } from "@/lib/news/page-data";
import { SOURCES } from "@/lib/news/sources";
import NewsList from "./NewsList";
import styles from "./news.module.css";

export const metadata: Metadata = {
  title: "AI news, good and bad | World Shift Technologies",
  description:
    "What's going right with AI, what's going wrong, and what people are doing about it. Short excerpts from reporting Drew Griffiths trusts, with a link to each full article.",
  alternates: { canonical: "/news" },
};

// The page is rebuilt at most once an hour, and right away when a story goes up or comes down.
export const revalidate = 3600;

export default async function NewsPage() {
  const stories = await pageStories();

  return (
    <SiteShell hello="Hi Drew, I was reading the news on your site. This is ">
      <section className="ws-lead">
        <div className="ws-wrap ws-stack">
          <h1>AI news, good and bad</h1>
          <p>
            I&apos;m hopeful about AI, and I don&apos;t want to sugarcoat it. Here&apos;s what&apos;s
            going right, what&apos;s going wrong, and what people are doing about it. Every headline
            opens the full article in a new tab.
          </p>
        </div>
      </section>

      <NewsList stories={stories} />

      <section className="ws-soft" aria-labelledby="how-title">
        <div className="ws-wrap ws-split ws-tops">
          <div className="ws-stack">
            <h2 id="how-title">How a story gets on this page</h2>
            <p>
              My AI assistant finds the stories and reads each article all the way through. It runs
              on Claude, made by Anthropic, and stories about Anthropic follow the same rules.
            </p>
          </div>
          <ul className="ws-fit">
            <li>It comes from one of the sources below, and someone put their name to it.</li>
            <li>It&apos;s reporting or published research. Opinion pieces and ads stay out.</li>
            <li>
              The excerpt is copied word for word. My assistant writes the line under it, and a second
              check compares that line with the article.
            </li>
            <li>Good news and bad news stay about even.</li>
            <li>
              If the outlet corrects a story, I say so here. If the article changes or disappears, I
              take the story down.
            </li>
          </ul>
        </div>
      </section>

      <section className="ws-white" aria-labelledby="sources-title">
        <div className="ws-wrap ws-stack">
          <h2 id="sources-title">Where the news comes from</h2>
          <p>
            These newsrooms and labs do their own reporting or research, and they let others share it
            with credit.
          </p>
          <ul className={styles.sources}>
            {SOURCES.map((source) => (
              <li key={source.id}>
                <h3>
                  <a href={source.home} target="_blank" rel="noopener noreferrer">
                    {source.name}
                  </a>
                </h3>
                <p>{source.why}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ws-about" aria-labelledby="wrong-title">
        <div className="ws-wrap ws-stack">
          <h2 id="wrong-title">See something wrong?</h2>
          <p>Tell me which story and what I missed. I&apos;ll look at it and fix it or take it down.</p>
          <div className="ws-actions">
            <EmailLink
              message="Hi Drew, something on your news page looks wrong. The story is "
              className="ws-btn ws-line"
            >
              Email me about a story
            </EmailLink>
          </div>
        </div>
      </section>

      <StartConversation />
    </SiteShell>
  );
}
