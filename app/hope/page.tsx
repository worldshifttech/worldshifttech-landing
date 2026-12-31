import type { Metadata } from "next";
import CopyButton from "@/app/components/site/CopyButton";
import SiteShell from "@/app/components/site/SiteShell";
import StartConversation from "@/app/components/site/StartConversation";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "You can't stop AI. You can still have hope. | World Shift Technologies",
  description:
    "Why Drew Griffiths is hopeful about AI, and three things anyone can try this week to use it and stay in charge.",
  alternates: { canonical: "/hope" },
};

const TRIES = [
  {
    title: "Let it interview you",
    why: "Most people start by asking AI for something. Start by letting it learn how you do the work.",
    words:
      "I'm going to tell you about one task I do every week. Ask me questions, one at a time, until you understand how I do it. Then tell me which part you could help with and which part should stay with me.",
  },
  {
    title: "Ask what it isn't sure about",
    why: "AI can sound certain and be wrong. This question gets you a second look before you use the answer.",
    words: "Which part of that answer are you least sure about, and how could I check it myself?",
  },
  {
    title: "Keep something for yourself",
    why: "Some work is worth doing by hand because you love it, or because it keeps you sharp.",
    words:
      "There's one thing I want to keep doing myself. Ask me what it is and why, then leave that part to me.",
  },
];

export default function HopePage() {
  return (
    <SiteShell hello="Hi Drew, I read your page about hope and AI. This is ">
      <section className="ws-lead">
        <div className="ws-wrap ws-stack">
          <h1>You can&apos;t stop AI. You can still have hope.</h1>
          <p>
            I teach people to work with AI, and I want that to be for everybody: business owners,
            teams, and people who are just trying to keep up.
          </p>
        </div>
      </section>

      <section className="ws-white" aria-label="Why I'm hopeful">
        <div className="ws-wrap ws-split ws-tops">
          <div className="ws-stack">
            <h2>What worries me</h2>
            <p>
              AI is replacing people. I don&apos;t think it helps to pretend it isn&apos;t. When
              nobody shows you how to use it, it feels like something that&apos;s being done to you.
            </p>
          </div>
          <div className="ws-stack">
            <h2>What gives me hope</h2>
            <p>
              It could help us live the life we want to live, and be passionate about the things we
              want to be passionate about.
            </p>
            <p>
              That part doesn&apos;t happen by itself. People have to come up with it. So I sit down
              with one person at a time and help them make it theirs.
            </p>
          </div>
        </div>
      </section>

      <section className="ws-soft" aria-labelledby="try-title">
        <div className="ws-wrap ws-stack">
          <h2 id="try-title">Three things to try this week</h2>
          <p>
            Copy the words into any AI chat you already have. Leave out passwords and anything
            private about other people.
          </p>
          <ol className="ws-tries">
            {TRIES.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.why}</p>
                <p className="ws-bubble ws-mine">{item.words}</p>
                <CopyButton text={item.words} label="Copy the words" done="Copied." />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ws-about" aria-labelledby="share-title">
        <div className="ws-wrap ws-stack">
          <h2 id="share-title">Know someone who&apos;s worried about AI?</h2>
          <p>Send them this page. Then tell me what they said.</p>
          <CopyButton text={`${site.url}/hope`} label="Copy the link" done="Link copied." />
        </div>
      </section>

      <StartConversation />
    </SiteShell>
  );
}
