import Parser from "rss-parser";
import type { Source, NewContentItem } from "@/db/schema";

const parser = new Parser({
  timeout: 10000,
  headers: { "User-Agent": "PantaRhei/1.0 RSS Reader" },
});

function buildRssUrl(source: Source): string {
  if (source.externalFeedUrl) return source.externalFeedUrl;
  const url = source.url;
  if (url.includes("substack.com")) {
    return url.replace(/\/$/, "") + "/feed";
  }
  return url.replace(/\/$/, "") + "/feed";
}

export async function collectNewsletter(
  source: Source
): Promise<NewContentItem[]> {
  const rssUrl = buildRssUrl(source);

  let feed: Awaited<ReturnType<typeof parser.parseURL>>;
  try {
    feed = await parser.parseURL(rssUrl);
  } catch {
    return [];
  }

  return (feed.items ?? []).slice(0, 10).map((item) => ({
    sourceId: source.id,
    platform: "newsletter" as const,
    externalId: item.guid ?? item.link,
    url: item.link ?? "",
    title: item.title ?? "Untitled",
    author: item.creator ?? feed.title,
    rawText: item.contentSnippet ?? item.summary ?? "",
    publishedAt: item.pubDate ? new Date(item.pubDate) : undefined,
    thumbnailUrl: item.enclosure?.url,
    tags: [],
    importanceScore: 0,
    status: "new" as const,
  })).filter((item) => item.url);
}
