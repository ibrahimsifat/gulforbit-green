import type { MetadataRoute } from "next";
import { SEO_CONFIG } from "@/lib/seo";

export const dynamic = "force-static";

/** Search engines and AI answer engines are allowed; naming the AI agents documents the decision. */
export default function robots(): MetadataRoute.Robots {
  const aiAgents = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "Google-Extended", "PerplexityBot", "Perplexity-User", "ClaudeBot", "Claude-SearchBot", "Applebot-Extended", "CCBot"];
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...aiAgents.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: `${SEO_CONFIG.siteUrl}/sitemap.xml`,
  };
}
