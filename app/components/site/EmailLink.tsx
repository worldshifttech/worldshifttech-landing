"use client";

import { useState } from "react";
import { site } from "@/lib/site";

// Opens the visitor's own email app with a hello already typed. They send it themselves.
// Some computers have no email app set up, so a click also shows the address to write to.
export default function EmailLink({
  message,
  className,
  children,
}: {
  message: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [note, setNote] = useState("");
  const href = `mailto:${site.email}?subject=${encodeURIComponent("Hi Drew")}&body=${encodeURIComponent(message)}`;

  return (
    <>
      <a
        href={href}
        onClick={() => setNote(`If your email didn't open, write to ${site.email}.`)}
        className={className}
      >
        {children}
      </a>
      <span className="ws-said" role="status">
        {note}
      </span>
    </>
  );
}
