import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old quiz and audit wizard are no longer offered. Every page with content keeps its address.
  async redirects() {
    return [
      { source: "/meet", destination: "/", permanent: false },
      { source: "/audit", destination: "/", permanent: false },
    ];
  },
  // Lets a phone open the contact straight into its "save" screen.
  async headers() {
    return [
      {
        source: "/drew-griffiths.vcf",
        headers: [
          { key: "Content-Type", value: "text/vcard; charset=utf-8" },
          { key: "Content-Disposition", value: 'inline; filename="drew-griffiths.vcf"' },
        ],
      },
    ];
  },
};

export default nextConfig;
