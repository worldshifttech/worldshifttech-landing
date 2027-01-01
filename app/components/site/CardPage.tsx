import Image from "next/image";
import Link from "next/link";
import EmailLink from "./EmailLink";
import TextLink from "./TextLink";
import { isDraft, PITCH, showStarterFile, site } from "@/lib/site";
import "./site.css";

const HELLO = showStarterFile
  ? "Hi Drew, it was good to meet you. I just got your starter file. This is "
  : "Hi Drew, it was good to meet you. This is ";

// "It was great meeting you." With a phone number it is the private page Drew's card opens.
// Without one it is the public /connect page, where people write an email instead.
export default function CardPage({
  phone,
  contactHref,
}: {
  phone?: { dial: string; shown: string };
  contactHref: string;
}) {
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
          <a href={contactHref} className="ws-btn">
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
            {phone ? (
              <TextLink dial={phone.dial} message={HELLO} className="ws-btn ws-line">
                Text Drew
              </TextLink>
            ) : (
              <EmailLink message={HELLO} className="ws-btn ws-line">
                Email Drew
              </EmailLink>
            )}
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
              ? `The file gets you started. When you want it shaped around your work, or want the same for people on your team, ${phone ? "text" : "email"} me.`
              : `When you want your own assistant, shaped around your work, or want the same for people on your team, ${phone ? "text" : "email"} me.`}
          </p>
          <p className="ws-number">
            {phone ? phone.shown : <a href={`mailto:${site.email}`}>{site.email}</a>}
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
