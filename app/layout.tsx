import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://worldshifttech.com"),
  title: "Human-first AI practices for teams | Drew Griffiths, World Shift Technologies",
  description:
    "Drew Griffiths helps teams build good AI practices, with a human-first approach. Each person gets an assistant that knows how they work. Denver, Colorado.",
  icons: {
    icon: "/wst-icon.svg",
  },
  // The picture people see when a link is shared. Each page's own title and description go with it.
  openGraph: {
    type: "website",
    siteName: "World Shift Technologies",
    images: [{ url: "/share.png", width: 1200, height: 630, alt: "Drew Griffiths, World Shift Technologies" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#F4F2EE] text-[#00205C]">
        {children}
      </body>
    </html>
  );
}
