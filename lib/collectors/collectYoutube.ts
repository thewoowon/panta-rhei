import Parser from "rss-parser";
import type { Source, NewContentItem } from "@/db/schema";

const parser = new Parser({ timeout: 10000 });

async function resolveChannelId(source: Source): Promise<string | null> {
  if (source.channelId) return source.channelId;

  const url = source.url;
  const handleMatch = url.match(/@([\w-]+)/);
  if (!handleMatch) return null;

  const handle = handleMatch[1];
  try {
    const res = await fetch(`https://www.youtube.com/@${handle}`, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    const html = await res.text();
    const channelIdMatch = html.match(/"channelId":"(UC[\w-]+)"/);
    return channelIdMatch?.[1] ?? null;
  } catch {
    return null;
  }
}

export async function collectYoutube(source: Source): Promise<NewContentItem[]> {
  const channelId = await resolveChannelId(source);
  if (!channelId) return [];

  const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
  let feed: Awaited<ReturnType<typeof parser.parseURL>>;
  try {
    feed = await parser.parseURL(rssUrl);
  } catch {
    return [];
  }

  return (feed.items ?? []).slice(0, 10).map((item) => ({
    sourceId: source.id,
    platform: "youtube" as const,
    externalId: item.id ?? item.link,
    url: item.link ?? "",
    title: item.title ?? "Untitled",
    author: feed.title,
    rawText: item.contentSnippet ?? "",
    publishedAt: item.pubDate ? new Date(item.pubDate) : undefined,
    thumbnailUrl: item.enclosure?.url,
    tags: ["youtube"],
    importanceScore: 0,
    status: "new" as const,
  })).filter((item) => item.url);
}
