"use client";

import { useState } from "react";
import type { PageStory } from "@/lib/news/page-data";
import type { Tone } from "@/lib/news/types";
import styles from "./news.module.css";

const TONES: { tone: Tone; label: string; noteLabel: string }[] = [
  { tone: "good", label: "Good news", noteLabel: "Not settled yet" },
  { tone: "bad", label: "Bad news", noteLabel: "What could help" },
  { tone: "both", label: "A bit of both", noteLabel: "Worth knowing" },
];
const toneOf = (tone: Tone) => TONES.find((t) => t.tone === tone)!;

// The bar shows how the page is balanced, and each part of it is also the filter.
export default function NewsList({ stories }: { stories: PageStory[] }) {
  const [show, setShow] = useState<Tone | "all">("all");
  const count = (tone: Tone) => stories.filter((s) => s.tone === tone).length;
  const shown = stories.filter((s) => show === "all" || s.tone === show);

  if (!stories.length) {
    return (
      <section className="ws-white">
        <div className="ws-wrap">
          <p>No stories right now. New ones go up as soon as they&apos;ve been checked.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="ws-white" aria-label="Stories">
      <div className="ws-wrap">
        <div className={styles.filter} role="group" aria-label="Choose which news to show">
          <button type="button" aria-pressed={show === "all"} onClick={() => setShow("all")}>
            All {stories.length}
          </button>
          {TONES.filter((t) => count(t.tone) > 0).map(({ tone, label }) => (
            <button
              key={tone}
              type="button"
              aria-pressed={show === tone}
              onClick={() => setShow(show === tone ? "all" : tone)}
            >
              <span className={styles.mark} data-tone={tone} aria-hidden="true" />
              {label} {count(tone)}
            </button>
          ))}
        </div>

        <ol className={styles.stories}>
          {shown.map((story, index) => {
            const { label, noteLabel } = toneOf(story.tone);
            return (
              <li key={story.id} className={index === 0 && show === "all" ? styles.first : undefined}>
                <article className={styles.story}>
                  <p className={styles.about}>
                    <strong>
                      <span className={styles.mark} data-tone={story.tone} aria-hidden="true" />
                      {label}
                    </strong>
                    <span>{story.source}</span>
                    <span>{story.author}</span>
                    <span>{story.date}</span>
                  </p>
                  <div className={styles.words}>
                    <h2>
                      <a href={story.url} target="_blank" rel="noopener noreferrer">
                        {story.headline}
                      </a>
                    </h2>
                    <blockquote cite={story.url}>{story.excerpt}</blockquote>
                    <p className={styles.note}>
                      <strong>{noteLabel}:</strong> {story.note}
                    </p>
                    {story.correction && (
                      <p className={styles.note}>
                        <strong>Corrected:</strong> {story.correction}
                      </p>
                    )}
                    <p className={styles.links}>
                      <a className="ws-more" href={story.url} target="_blank" rel="noopener noreferrer">
                        Read the full article on {story.source}
                        <span aria-hidden="true"> ↗</span>
                        <span className={styles.spoken}> (opens in a new tab)</span>
                      </a>
                      {story.also.map((other) => (
                        <a key={other.url} href={other.url} target="_blank" rel="noopener noreferrer">
                          Also on {other.source}
                        </a>
                      ))}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
