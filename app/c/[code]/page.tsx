import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CardPage from "@/app/components/site/CardPage";
import { phoneFromCode } from "@/lib/card";

// The page Drew's NFC card opens, with Drew's number on it. Nothing links here, search engines are
// told to skip it, and it sends its own address to no other site. Any other code gives a 404.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Great meeting you | Drew Griffiths",
  description: "Save Drew's contact.",
  robots: { index: false, follow: false, noarchive: true },
  referrer: "no-referrer",
};

export default async function PrivateCard({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const phone = phoneFromCode(code);
  if (!phone) notFound();
  return <CardPage phone={phone} contactHref={`/c/${code}/contact`} />;
}
