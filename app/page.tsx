import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteShell from "@/app/components/site/SiteShell";
import StartConversation from "@/app/components/site/StartConversation";
import EmailLink from "@/app/components/site/EmailLink";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Plain facts for search engines and AI assistants. Everything here is also said on the page.
const FACTS = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "World Shift Technologies",
  url: site.url,
  logo: `${site.url}/World_shift_tech_LOGO_PRIMARY.png`,
  image: `${site.url}/Drew_Headshot.jpg`,
  description:
    "Drew Griffiths helps teams build good AI practices, with a human-first approach, and sets up AI assistants, Team Brains and small custom tools.",
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Denver", addressRegion: "CO", addressCountry: "US" },
  founder: {
    "@type": "Person",
    name: "Drew Griffiths",
    jobTitle: "Founder",
    sameAs: [site.linkedin, site.mysticArtificer],
  },
};

const HELLO = "Hi Drew, I found your site and I'd like to talk. This is ";

export default function Home() {
  return (
    <SiteShell hello={HELLO}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FACTS) }} />
      <section className="ws-hero">
        <div className="ws-herotext">
          <h1>
            {/* The same words as HEADLINE, with "human-first" kept on one line. */}
            I help teams build good AI practices, with a <span className="ws-keep">human-first</span>{" "}
            approach.
          </h1>
          <p>
            AI isn&apos;t going away. I educate people on the good and the bad, so they feel confident
            living and working with it.
          </p>
          <div className="ws-actions">
            <a href={site.calendar} target="_blank" rel="noopener noreferrer" className="ws-btn">
              Book a call
            </a>
            <EmailLink message={HELLO} className="ws-btn ws-line">
              Email me
            </EmailLink>
          </div>
        </div>
        <div className="ws-face">
          <Image src="/Drew_Headshot.jpg" alt="Drew Griffiths, smiling, in a dark flat cap" width={829} height={829} priority />
          <p className="ws-bubble ws-theirs">Hi, I&apos;m Drew. What fills up your team&apos;s week?</p>
        </div>
      </section>

      <section className="ws-white" aria-labelledby="managed-title">
        <div className="ws-wrap ws-split ws-tops">
          <h2 id="managed-title">Managed services, in plain words</h2>
          <p>
            Once your team is set up, I can take on part of your everyday work, like running
            projects, looking after accounts, or being the extra eyes your operations need.
          </p>
        </div>
      </section>

      <section className="ws-soft" aria-labelledby="practices-title">
        <div className="ws-wrap ws-split ws-tops">
          <h2 id="practices-title">What good practices look like</h2>
          <ul className="ws-fit">
            <li>
              <strong>Start with the work.</strong>{" "}
              We look at what fills your team&apos;s day before
              we pick a tool.
            </li>
            <li>
              <strong>Use as little as the job needs.</strong>{" "}
              Some jobs don&apos;t need AI at all.
            </li>
            <li>
              <strong>People make the calls.</strong>{" "}
              AI can write the draft. Someone on your team
              decides what happens to it.
            </li>
            <li>
              <strong>Check what it tells you.</strong>{" "}
              AI makes mistakes, so someone gives its work a second look.
            </li>
            <li>
              <strong>Take it a little at a time.</strong>{" "}
              Get comfortable with one thing, then add the next.
            </li>
          </ul>
        </div>
      </section>

      <section className="ws-white" aria-labelledby="assistant-title">
        <div className="ws-wrap ws-split">
          <div className="ws-stack">
            <h2 id="assistant-title">An assistant for each person</h2>
            <p>
              I sit down with each person on your team. They show me how they work, what they wait on
              and where things get lost. Then we set up an assistant around that, so it works with
              them like a coworker.
            </p>
            <p>
              They practice on their real work: how to tell it what they want, and where it can find
              answers.
            </p>
            <p>It&apos;s not there to automate anyone out.</p>
          </div>
          <figure className="ws-chat">
            <p className="ws-bubble ws-mine">What am I waiting on before Friday?</p>
            <p className="ws-bubble ws-theirs">
              Two things. Sam still owes you the March numbers, and the new schedule needs your yes.
              I wrote Sam a short nudge. Want to read it?
            </p>
            <p className="ws-bubble ws-mine">Yes, and hold the schedule. I want to ask the crew first.</p>
            <figcaption>An example of a chat with an assistant that knows your work.</figcaption>
          </figure>
        </div>
      </section>

      <section className="ws-pair" aria-label="Team Brain and small tools">
        <div className="ws-half ws-soft">
          <h2>A Team Brain</h2>
          <p>
            One place where a team&apos;s work, how-tos and decisions live, so people and their AI
            can both find them. It can live in a tool you already use, like ClickUp.
          </p>
          <Link href="/teams" className="ws-more">
            How I work with a team
          </Link>
          <Link href="/clickup" className="ws-more">
            Here for ClickUp? Start here
          </Link>
        </div>
        <div className="ws-half ws-deep">
          <h2>A small tool of your own</h2>
          <p>
            I can build small custom apps, like a tracker or a searchable guide, and connect the
            tools you already use, so your work gets easier.
          </p>
          <p>
            Mystic Artificer is where I make personal ones. Each is built around one person, one
            group or one idea.
          </p>
          <a href={site.mysticArtificer} className="ws-more">
            Visit Mystic Artificer
          </a>
        </div>
      </section>

      <section className="ws-white" aria-labelledby="hope-title">
        <div className="ws-wrap ws-stack ws-quote">
          <h2 id="hope-title">Why I&apos;m hopeful</h2>
          <blockquote>
            I still believe the mind is the most powerful tool this universe has to offer. I believe
            in building things that help enhance and support the mind.
          </blockquote>
          <p>
            AI has done some bad, and it can do a lot of good. I&apos;m going to see that the good
            outshines the bad, and I&apos;d like your team to be part of that.
          </p>
          <Link href="/hope" className="ws-more">
            Read about hope and AI, with three things to try
          </Link>
        </div>
      </section>

      <section className="ws-about" aria-labelledby="about-title">
        <div className="ws-wrap ws-split">
          <h2 id="about-title">Who you&apos;d be working with</h2>
          <div className="ws-stack">
            <p>
              I&apos;ve been an operations consultant since 2018. I&apos;ve been part of many teams,
              helped set up how they work, and trained the people doing it. I&apos;m based in
              Denver, Colorado.
            </p>
            <p>
              I work best with mid-size companies that have a lot of operations work and nobody
              in-house for AI. If you&apos;re on your own, I can help you set up an assistant too.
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
