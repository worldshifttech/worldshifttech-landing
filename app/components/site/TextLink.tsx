"use client";

import { useState } from "react";
import { site } from "@/lib/site";

// Opens the visitor's own messages app with a hello already typed. They send it themselves.
// iPhone and Android expect the typed words after different marks in the link, so the click
// picks the right one. A computer often has no messages app, so there the words are copied.
export default function TextLink({
  message,
  className,
  children,
}: {
  message: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [note, setNote] = useState("");
  const body = encodeURIComponent(message);

  function onClick(event: React.MouseEvent<HTMLAnchorElement>) {
    const agent = navigator.userAgent;
    const isApple =
      /iPhone|iPad|iPod/.test(agent) ||
      (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1);
    if (isApple) {
      event.currentTarget.href = `sms:${site.phoneDial}&body=${body}`;
      return;
    }
    if (/Android/.test(agent)) {
      event.currentTarget.href = `sms:${site.phoneDial}?body=${body}`;
      return;
    }
    event.preventDefault();
    const fallback = `Text me at ${site.phoneShown} from your phone.`;
    if (!navigator.clipboard) {
      setNote(fallback);
      return;
    }
    navigator.clipboard.writeText(message.trim()).then(
      () => setNote(`Your hello is copied. Text it to ${site.phoneShown} from your phone.`),
      () => setNote(fallback)
    );
  }

  return (
    <>
      <a
        href={`sms:${site.phoneDial}?&body=${body}`}
        onClick={onClick}
        className={className}
        data-text={message}
      >
        {children}
      </a>
      <span className="ws-said" role="status">
        {note}
      </span>
    </>
  );
}
