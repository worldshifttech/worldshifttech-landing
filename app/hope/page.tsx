import type { Metadata } from "next";
import CopyButton from "@/app/components/site/CopyButton";
import SiteShell from "@/app/components/site/SiteShell";
import StartConversation from "@/app/components/site/StartConversation";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI isn't going anywhere, but you can still have hope | World Shift Technologies",
  description:
    "If AI worries you, start here. Drew Griffiths on the bad, the good, and three small things anyone can try this week.",
  alternates: { canonical: "/hope" },
};

const TRIES = [
  {
    title: "Let it interview you",
    why: "It's easy to start by asking AI for something. Try letting it learn how you do the work first.",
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
          <h1>AI isn&apos;t going anywhere, but you can still have hope.</h1>
          <p>
            AI has done some bad things. It can do a lot of good, too, and I&apos;m going to see that
            the good outshines the bad. I do that by helping people and teams build good AI
            practices, where people come first.
          </p>
        </div>
      </section>

      <section className="ws-white" aria-label="Why I'm hopeful">
        <div className="ws-wrap ws-split ws-tops">
          <div className="ws-stack">
            <h2>Some of it is bad</h2>
            <p>
              Companies have{" "}
              <a href="https://www.cbsnews.com/news/ai-layoffs-job-cuts-challenger-report-april-2026/">
                named AI as a reason for cutting jobs
              </a>
              . Authors{" "}
              <a href="https://abcnews.com/Technology/wireStory/judge-approves-15b-anthropic-settlement-pirated-books-train-134949964">
                sued after pirated copies of their books
              </a>{" "}
              were used to train it.
            </p>
            <p>
              If you&apos;d rather not touch it, I understand why. It will still be around, and you
              deserve a say in how it&apos;s used. Building up what you know gives you one.
            </p>
          </div>
          <div className="ws-stack">
            <h2>There&apos;s good in it, too</h2>
            <p>
              It can help you start the email you&apos;ve been putting off, or put a confusing letter
              into plain words. It can keep track of the small things, so you don&apos;t have to carry
              them in your head.
            </p>
            <p>
              It could help us live the life we want to live, and be passionate about the things we
              want to be passionate about.
            </p>
            <p>
              That part doesn&apos;t happen by itself. People have to come up with it. So I sit down
              with people and help them make it theirs.
            </p>
          </div>
        </div>
      </section>

      <section className="ws-about" aria-labelledby="how-title">
        <div className="ws-wrap ws-split ws-tops">
          <h2 id="how-title">How I use it with people</h2>
          <ul className="ws-fit">
            <li>You make the calls. It can write the reply, and you decide whether to send it.</li>
            <li>We use as little as the job needs. Some jobs don&apos;t need AI at all.</li>
            <li>It helps people with their work. It&apos;s not there to automate anyone out.</li>
          </ul>
        </div>
      </section>

      <section className="ws-soft" aria-labelledby="try-title">
        <div className="ws-wrap ws-stack">
          <h2 id="try-title">Three small things to try this week</h2>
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
          <p>Send them this page. If they want to talk about it, I&apos;d like to hear from them.</p>
          <CopyButton text={`${site.url}/hope`} label="Copy the link" done="Link copied." />
        </div>
      </section>

      <StartConversation />
    </SiteShell>
  );
}
