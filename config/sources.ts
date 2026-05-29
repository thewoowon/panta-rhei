import type { NewSource } from "@/db/schema";

type SourceSeed = Omit<NewSource, "id" | "createdAt" | "updatedAt" | "lastFetchedAt">;

export const initialSources: SourceSeed[] = [
  { name: "루카스", platform: "x", url: "https://x.com/lucas_flatwhite", handle: "lucas_flatwhite", priority: 5, fetchStrategy: "metadata", status: "active" },
  { name: "Geek News", platform: "x", url: "https://x.com/GeekNewsHada", handle: "GeekNewsHada", priority: 5, fetchStrategy: "metadata", status: "active" },
  { name: "Claude", platform: "x", url: "https://x.com/claudeai", handle: "claudeai", priority: 5, fetchStrategy: "metadata", status: "active" },
  { name: "Claude Code Community", platform: "x", url: "https://x.com/claude_code", handle: "claude_code", priority: 5, fetchStrategy: "metadata", status: "active" },
  { name: "Google AI", platform: "x", url: "https://x.com/GoogleAI", handle: "GoogleAI", priority: 5, fetchStrategy: "metadata", status: "active" },
  { name: "OpenAI", platform: "x", url: "https://x.com/OpenAI", handle: "OpenAI", priority: 5, fetchStrategy: "metadata", status: "active" },
  { name: "OpenAI Developers", platform: "x", url: "https://x.com/OpenAIDevs", handle: "OpenAIDevs", priority: 5, fetchStrategy: "metadata", status: "active" },
  { name: "Journey", platform: "x", url: "https://x.com/atmostbeautiful", handle: "atmostbeautiful", priority: 3, fetchStrategy: "metadata", status: "active" },
  { name: "Lenny's Newsletter", platform: "newsletter", url: "https://www.lennysnewsletter.com/", priority: 5, fetchStrategy: "rss", status: "active", externalFeedUrl: "https://www.lennysnewsletter.com/feed" },
  { name: "Ali Afridi / Sandhill", platform: "newsletter", url: "https://www.sandhill.io/", priority: 5, fetchStrategy: "rss", status: "active" },
  { name: "Chamath", platform: "newsletter", url: "https://chamath.substack.com/", priority: 3, fetchStrategy: "rss", status: "active", externalFeedUrl: "https://chamath.substack.com/feed" },
  { name: "빌더조쉬", platform: "youtube", url: "https://www.youtube.com/@builderjoshkim", priority: 5, fetchStrategy: "rss", status: "active" },
  { name: "OpenAI YouTube", platform: "youtube", url: "https://www.youtube.com/@OpenAI", priority: 5, fetchStrategy: "rss", status: "active" },
  { name: "Anthropic YouTube", platform: "youtube", url: "https://www.youtube.com/anthropic-ai", priority: 5, fetchStrategy: "rss", status: "active" },
  { name: "AI Species", platform: "youtube", url: "https://www.youtube.com/@AISpecies", priority: 3, fetchStrategy: "rss", status: "active" },
  { name: "Mo Bitar", platform: "youtube", url: "https://www.youtube.com/@atmoio", priority: 3, fetchStrategy: "rss", status: "active" },
];
