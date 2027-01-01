import type { APIRoute } from "astro";

const aiCrawlerUserAgents = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Google-Extended",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "CCBot",
  "Bytespider",
  "Meta-ExternalAgent",
  "Applebot-Extended",
  "cohere-ai",
  "PerplexityBot",
];

const getRobotsTxt = (sitemapURL: URL) => `
${aiCrawlerUserAgents.map(userAgent => `User-agent: ${userAgent}\nDisallow: /`).join("\n\n")}

User-agent: *
Allow: /

Sitemap: ${sitemapURL.href}
`;

export const GET: APIRoute = ({ site }) => {
  const sitemapURL = new URL("sitemap-index.xml", site);
  return new Response(getRobotsTxt(sitemapURL));
};
