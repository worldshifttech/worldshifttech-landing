import type { Metadata } from "next";
import CardPage from "@/app/components/site/CardPage";

// For people Drew has met, so search engines skip it. Anyone can open it, so it has no phone number.
export const metadata: Metadata = {
  title: "Great meeting you | Drew Griffiths, World Shift Technologies",
  description: "Save Drew's contact, and email when you want help for your team or an AI assistant of your own.",
  robots: { index: false, follow: true },
};

export default function ConnectPage() {
  return <CardPage contactHref="/drew-griffiths.vcf" />;
}
