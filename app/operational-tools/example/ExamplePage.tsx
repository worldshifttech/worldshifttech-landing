"use client";

import EmailLink from "@/app/components/site/EmailLink";
import { site } from "@/lib/site";
import Play from "./Play";

// The words around the game, and the two ways to reach Drew at the end of it.
export default function ExamplePage() {
  return (
    <Play
      lead={
        <div>
          <h1>Pick a dashboard</h1>
          <p>Five kinds of business, and a working dashboard for each. The companies and the numbers are made up.</p>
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
