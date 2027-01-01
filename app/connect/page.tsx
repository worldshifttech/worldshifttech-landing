import type { Metadata } from "next";
import CardPage from "@/app/components/site/CardPage";

// For people Drew has met, so search engines skip it. Anyone can open it, so it has no phone number.
export const metadata: Metadata = {
  title: "Great meeting you | Drew Griffiths, World Shift Technologies",
  description: "Save Drew's contact, and email when you want help setting up your own AI assistant.",
  robots: { index: false, follow: true },
};

export default function ConnectPage() {
  return <CardPage contactHref="/drew-griffiths.vcf" />;
}
