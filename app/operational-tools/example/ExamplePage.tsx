"use client";

import EmailLink from "@/app/components/site/EmailLink";
import { site } from "@/lib/site";
import Play from "./Play";

// The words around the game, and the two ways to reach Drew at the end of it.
export default function ExamplePage() {
  return (
    <Play
      lead={
        <div className="ws-stack">
          <h1>A tool made for one person</h1>
          <p>
            Pick someone and run a few minutes of their day. Each tool starts with what that person
            said gets in their way. The people, the companies and the numbers are made up.
          </p>
        </div>
      }
      talk={(message) => (
        <div className="ws-actions">
          <EmailLink message={message} className="ws-btn">
            Email me this sketch
          </EmailLink>
          <a href={site.calendar} target="_blank" rel="noopener noreferrer" className="ws-btn ws-line">
            Book a call
          </a>
        </div>
      )}
    />
  );
}
