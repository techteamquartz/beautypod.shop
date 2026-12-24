import type { MetadataRoute } from "next";
import { SITE_URL } from "@/utils/seo";

export default function robots(): MetadataRoute.Robots {
  const disallow = ["/api/", "/book-now"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      // ChatGPT search, Perplexity and Claude search crawlers
      {
        userAgent: ["OAI-SearchBot", "PerplexityBot", "Claude-SearchBot"],
        allow: "/",
        disallow,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
