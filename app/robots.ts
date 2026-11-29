import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";

// Crawlers that bring no shoppers but crawl heavily (AI scrapers, SEO tools).
// Polite bots obey this; the rest are stopped by the Vercel Firewall rules (see VERCEL-FREE-PLAN.md).
const BLOCKED = [
  "GPTBot", "ChatGPT-User", "OAI-SearchBot", "CCBot", "ClaudeBot", "anthropic-ai", "Claude-Web", "Google-Extended",
  "PerplexityBot", "Bytespider", "Amazonbot", "Applebot-Extended", "meta-externalagent", "FacebookBot", "Diffbot",
  "ImagesiftBot", "Omgilibot", "cohere-ai", "AhrefsBot", "SemrushBot", "MJ12bot", "DotBot", "BLEXBot", "DataForSeoBot",
  "PetalBot", "Barkrowler", "SeekportBot", "serpstatbot", "MegaIndex", "ZoominfoBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...BLOCKED.map((userAgent) => ({ userAgent, disallow: "/" })),
      {
        userAgent: "*",
        allow: "/",
        // private pages + endless search/filter URL combinations
        disallow: ["/cart", "/checkout", "/account", "/order-success", "/wishlist", "/login", "/register", "/products?", "/track-order?"],
        crawlDelay: 5,
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
