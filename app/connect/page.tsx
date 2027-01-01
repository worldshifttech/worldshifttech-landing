import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EmailLink from "@/app/components/site/EmailLink";
import { isDraft, PITCH, showStarterFile, site } from "@/lib/site";
import "@/app/components/site/site.css";

// The page Drew's NFC card opens. It is for people Drew has met, so search engines skip it.
export const metadata: Metadata = {
  title: "Great meeting you | Drew Griffiths, World Shift Technologies",
  description: "Save Drew's contact, and email when you want help setting up your own AI assistant.",
  robots: { index: false, follow: true },
};

const HELLO = showStarterFile
  ? "Hi Drew, it was good to meet you. I just got your starter file. This is "
  : "Hi Drew, it was good to meet you. This is ";

export default function ConnectPage() {
  return (
    <div className="ws ws-cardpage">
      {isDraft && <p className="ws-draft">Draft. This isn&apos;t live yet.</p>}
      <main className="ws-card">
        <div className="ws-cardbar">
          <Image
            src="/World_shift_tech_LOGO_PRIMARY.png"
            alt="World Shift Technologies"
            width={180}
            height={44}
            priority
          />
        </div>
        <div className="ws-cardtop">
          <Image src="/Drew_Headshot.jpg" alt="Drew Griffiths" width={829} height={829} priority />
          <h1>It was great meeting you.</h1>
        </div>

        <section>
          <p>{PITCH}</p>
          <a href="/drew-griffiths.vcf" className="ws-btn">
            Save my contact
          </a>
        </section>

        <section className="ws-soft">
          {showStarterFile ? (
            <>
              <h2>Something to start with</h2>
              <p>
                A free starter file for Claude Duet. It helps you set up your own assistant, and it
                comes from me.
              </p>
              {site.starterFile.confirmed ? (
                <a href={site.starterFile.path} download className="ws-btn">
                  Get the starter file
                </a>
              ) : (
                <p className="ws-btn ws-waiting">Get the starter file (waiting for the final file)</p>
              )}
            </>
          ) : (
            <h2>Keep in touch</h2>
          )}
          <div className="ws-two">
            <EmailLink message={HELLO} className="ws-btn ws-line">
              Email Drew
            </EmailLink>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="ws-btn ws-line">
              LinkedIn
            </a>
          </div>
          {showStarterFile && (
            <p className="ws-fine">You need a Claude plan that includes Claude Duet.</p>
          )}
        </section>

        <section className="ws-cardnext">
          <h2>When you want the next step</h2>
          <p>
            {showStarterFile
              ? "The file gets you started. When you want it shaped around your work, or want the same for people on your team, email me."
              : "When you want your own assistant, shaped around your work, or want the same for people on your team, email me."}
          </p>
          <p className="ws-number">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <Link href="/" className="ws-more">
            See what I do
          </Link>
        </section>

        <p className="ws-fine ws-cardend">
          {showStarterFile && "Claude Duet is made by Anthropic. The starter file is my own. "}
          &copy; {new Date().getFullYear()} World Shift Technologies
        </p>
      </main>
    </div>
  );
}
