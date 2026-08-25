/**
 * robots.ts — Dynamic robots.txt
 *
 * Allows all crawlers on public pages, disallows /api/ routes.
 * Points to the sitemap URL for better SEO indexing.
 *
 * Generated at build time by Next.js Metadata API.
 */
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: "https://travel-unbounded.vercel.app/sitemap.xml",
  };
}
