"use client";

// Opens the visitor's own messages app with a hello already typed. Used only on the private card
// page, which hands it the number. iPhone and Android expect the typed words after different marks.
export default function TextLink({
  dial,
  message,
  className,
  children,
}: {
  dial: string;
  message: string;
  className?: string;
  children: React.ReactNode;
}) {
  const body = encodeURIComponent(message);

  function onClick(event: React.MouseEvent<HTMLAnchorElement>) {
    const agent = navigator.userAgent;
    const isApple =
      /iPhone|iPad|iPod/.test(agent) ||
      (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1);
    if (isApple) event.currentTarget.href = `sms:${dial}&body=${body}`;
    else if (/Android/.test(agent)) event.currentTarget.href = `sms:${dial}?body=${body}`;
  }

  return (
    <a href={`sms:${dial}?&body=${body}`} onClick={onClick} className={className}>
      {children}
    </a>
  );
}
