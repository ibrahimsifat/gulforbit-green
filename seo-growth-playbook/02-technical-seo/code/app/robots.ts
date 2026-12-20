import type { MetadataRoute } from "next";
import { SEO_CONFIG } from "@/lib/seo";

/**
 * Allow search engines AND AI answer engines. Naming the AI agents explicitly
 * documents the decision and survives a future `User-agent: *` tightening.
 */
export default function robots(): MetadataRoute.Robots {
  const disallowed = ["/admin/", "/api/"];

  const aiAgents = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "Google-Extended",
    "PerplexityBot",
    "Perplexity-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "anthropic-ai",
    "Applebot-Extended",
    "CCBot",
  ];

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: disallowed },
      ...aiAgents.map((agent) => ({ userAgent: agent, allow: "/", disallow: disallowed })),
    ],
    sitemap: [
      `${SEO_CONFIG.siteUrl}/sitemap.xml`,
      // `${SEO_CONFIG.siteUrl}/video-sitemap.xml`,
    ],
  };
}
