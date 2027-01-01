import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/app/components/site/SiteShell";
import StartConversation from "@/app/components/site/StartConversation";
import EmailLink from "@/app/components/site/EmailLink";

const HELLO = "Hi Drew, I'm thinking about help for my team. This is ";

export const metadata: Metadata = {
  title: "AI help for operations teams, one person at a time | World Shift Technologies",
  description:
    "For mid-size companies with a lot of operations work and nobody in-house for AI. Drew Griffiths meets with each person you choose and sets up help that fits how they work.",
  alternates: { canonical: "/teams" },
};

const STEPS = [
  {
    title: "We talk",
    text: "I learn who you are and where your work lives: the tools, the people, and the things only one person knows.",
  },
  {
    title: "We connect it",
    text: "Your email, your project tool and whatever else you already use get tied into one AI platform, like Claude. I keep it simple.",
  },
  {
    title: "We work side by side",
    text: "I sit down with each person, and we do the work they already have in front of them. That's how they learn it.",
  },
];

const FIT = [
  "Your days are full of operations work, and a lot of it lives in people's heads.",
  "Nobody on the team knows AI well, or it landed on someone who was already busy.",
  "You want to keep your people and help them get further.",
  "You're a mid-size company or an agency with a lot of moving parts. Much of my work has been there.",
];

export default function TeamsPage() {
  return (
    <SiteShell hello={HELLO}>
      <section className="ws-lead">
        <div className="ws-wrap ws-stack">
          <h1>A whole team, one person at a time.</h1>
          <p>
            You choose who on your team should get help. I meet with each of them, and we set
            something up that fits how they work.
          </p>
          <div className="ws-actions">
            <EmailLink message={HELLO} className="ws-btn ws-light">
              Email me about your team
            </EmailLink>
          </div>
        </div>
      </section>

      <section className="ws-soft" aria-labelledby="brain-title">
        <div className="ws-wrap ws-split">
          <div className="ws-stack">
            <h2 id="brain-title">Everyone shares one Team Brain</h2>
            <p>
              A Team Brain is one place where your team&apos;s work, how-tos and decisions live, so
              people and their AI can both find them.
            </p>
            <p>
              It can live in a tool you already use. ClickUp is one example. Each person&apos;s
              assistant reads from it, so nobody has to explain the same thing twice.
            </p>
          </div>
          <div
            className="ws-brain"
            role="img"
            aria-label="Work, how-tos and decisions go into the Team Brain. Your people and their assistants both use it."
          >
            <div className="ws-row">
              <span>Work</span>
              <span>How-tos</span>
              <span>Decisions</span>
            </div>
            <i />
            <strong>Team Brain</strong>
            <i />
            <div className="ws-row">
              <span>Your people</span>
              <span>Their assistants</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ws-white" aria-labelledby="steps-title">
        <div className="ws-wrap ws-stack">
          <h2 id="steps-title">How it goes</h2>
          <ol className="ws-steps">
            {STEPS.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ws-about" aria-labelledby="fit-title">
        <div className="ws-wrap ws-split">
          <div className="ws-stack">
            <h2 id="fit-title">A good fit if</h2>
            <ul className="ws-fit">
              {FIT.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="ws-stack">
            <h2>Once it&apos;s set up</h2>
            <p>
              If you need extra eyes, I can stay on and take a part of the day-to-day, like project
              management or account management.
            </p>
            <p>
              I can also build small custom apps, like a tracker or a searchable guide, and connect
              the tools you already use, so your work gets easier.
            </p>
            <Link href="/library#work" className="ws-more">
              See examples of my work
            </Link>
          </div>
        </div>
      </section>

      <StartConversation />
    </SiteShell>
  );
}
