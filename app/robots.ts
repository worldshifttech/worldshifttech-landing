import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Search engines and AI assistants are both welcome on the public pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
