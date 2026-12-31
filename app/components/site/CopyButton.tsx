"use client";

import { useState } from "react";

export default function CopyButton({
  text,
  label,
  done,
}: {
  text: string;
  label: string;
  done: string;
}) {
  const [said, setSaid] = useState("");

  function onClick() {
    const failed = "Copying didn't work here. Press and hold the words to copy them.";
    if (!navigator.clipboard) {
      setSaid(failed);
      return;
    }
    navigator.clipboard.writeText(text).then(
      () => setSaid(done),
      () => setSaid(failed)
    );
  }

  return (
    <span className="ws-copy">
      <button type="button" className="ws-btn ws-line ws-small" onClick={onClick} data-copy={text} data-done={done}>
        {label}
      </button>
      <span className="ws-said" role="status">
        {said}
      </span>
    </span>
  );
}
