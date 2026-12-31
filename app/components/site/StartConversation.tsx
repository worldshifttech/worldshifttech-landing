import { site } from "@/lib/site";
import TextLink from "./TextLink";

const OPENERS = [
  "Hi Drew, I'd like to set up my own AI assistant.",
  "Hi Drew, I'm thinking about help for my team.",
  "Hi Drew, I have an idea for a small tool.",
  "Hi Drew, I'm not sure how I feel about AI yet. Can we talk?",
];

// The way to reach Drew at the end of every page: a text first, then the other ways.
export default function StartConversation() {
  return (
    <section className="ws-talk" id="talk" aria-labelledby="talk-title">
      <div className="ws-wrap ws-split">
        <div className="ws-stack">
          <h2 id="talk-title">Start a conversation</h2>
          <p>
            Pick the one that sounds like you. On your phone it opens a text to me, and you can
            change the words before you send it. On a computer it copies them.
          </p>
        </div>
        <div className="ws-reach">
          <p className="ws-number">{site.phoneShown}</p>
          <p className="ws-ways">
            <a href={site.calendar} target="_blank" rel="noopener noreferrer">
              Book a call
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <ul className="ws-openers">
          {OPENERS.map((opener) => (
            <li key={opener}>
              <TextLink message={`${opener} This is `} className="ws-bubble ws-mine">
                {opener}
              </TextLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
