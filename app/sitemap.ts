import type { MetadataRoute } from "next";
import { GUIDES, SERVICES, WORK } from "@/lib/library";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/library", ...[...GUIDES, ...SERVICES, ...WORK].map((entry) => entry.path)];
  return paths.map((path) => ({ url: `${site.url}${path === "/" ? "" : path}` }));
}
