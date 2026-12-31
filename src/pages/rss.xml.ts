import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { postFilter } from "@/utils/postFilter";

export const GET: APIRoute = async context => {
  const siteUrl = (context.site?.toString() ?? "https://example.com").replace(
    /\/+$/,
    ""
  );
  const feedUrl = `${siteUrl}/rss.xml`;
  const posts = (await getCollection("posts")).filter(postFilter);

  return rss({
    title: "Detritus from a Crowded Mind",
    description: "Essays and notes.",
    site: siteUrl,
    customData: [
      `<language>en-us</language>`,
      `<copyright>Posts licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Canonical origin: ${siteUrl}/</copyright>`,
      `<atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />`,
    ].join(""),
    xmlns: {
      atom: "http://www.w3.org/2005/Atom",
    },
    items: posts.map(post => ({
      title: post.data.title,
      pubDate: post.data.pubDatetime,
      description: post.data.description,
      link: `${siteUrl}/blog/${post.id}/`,
    })),
  });
};
