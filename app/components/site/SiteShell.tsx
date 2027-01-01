import Image from "next/image";
import Link from "next/link";
import { isDraft, site } from "@/lib/site";
import EmailLink from "./EmailLink";
import "./site.css";

const PAGES = [
  { href: "/teams", label: "For a team" },
  { href: "/hope", label: "Hope and AI" },
  { href: "/news", label: "AI news" },
  { href: "/library", label: "Library" },
];

// The frame every public page shares: header, footer and the site's own styles.
export default function SiteShell({
  hello,
  children,
}: {
  hello: string;
  children: React.ReactNode;
}) {
  return (
    <div className="ws">
      {isDraft && <p className="ws-draft">Draft. This isn&apos;t live yet.</p>}
      <header className="ws-nav">
        <div className="ws-wrap">
          <Link href="/" className="ws-logo">
            <Image
              src="/World_shift_tech_LOGO_PRIMARY.png"
              alt="World Shift Technologies, home"
              width={196}
              height={48}
              priority
            />
          </Link>
          <nav aria-label="Main">
            {PAGES.map((page) => (
              <Link key={page.href} href={page.href}>
                {page.label}
              </Link>
            ))}
          </nav>
          <div className="ws-navtext">
            <EmailLink message={hello} className="ws-btn ws-small">
              Email me
            </EmailLink>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="ws-foot">
        <div className="ws-wrap">
          {site.giving && <p>{site.giving}</p>}
          <p>
            {PAGES.map((page) => (
              <Link key={page.href} href={page.href}>
                {page.label}
              </Link>
            ))}
            <a href={site.linkedin}>LinkedIn</a>
            <a href={site.mysticArtificer}>Mystic Artificer</a>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </p>
          <p>&copy; {new Date().getFullYear()} World Shift Technologies</p>
        </div>
      </footer>
    </div>
  );
}
