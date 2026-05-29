import { generateObject } from "ai";
import { createAnthropic } from "@ai-sdk/anthropic";
import { z } from "zod";
import { db } from "@/db/client";
import { contentItems } from "@/db/schema";
import { eq, isNull, and } from "drizzle-orm";

const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SummarySchema = z.object({
  summary: z.string().describe("2-3 sentence summary in Korean"),
  oneLine: z.string().describe("One-line summary in Korean (max 80 chars)"),
  tags: z.array(z.string()).describe("2-5 relevant tags"),
  importanceScore: z.number().min(0).max(100).describe("Importance score 0-100"),
  urgencyScore: z.number().min(0).max(100).describe("Urgency score"),
  noveltyScore: z.number().min(0).max(100).describe("Novelty score"),
});

const PRIORITY_KEYWORDS = [
  "OpenAI", "Anthropic", "Claude Code", "agents", "MCP", "AI coding",
  "product", "startup", "inference", "model release", "API", "developer tools",
  "automation", "workflow", "builder", "revenue", "growth",
];

export async function summarizeItem(item: {
  id: string;
  title: string;
  rawText?: string | null;
  url: string;
  platform: string;
  author?: string | null;
}): Promise<void> {
  if (!process.env.ANTHROPIC_API_KEY) return;

  const hasPriorityKeyword = PRIORITY_KEYWORDS.some(
    (kw) =>
      item.title.toLowerCase().includes(kw.toLowerCase()) ||
      (item.rawText ?? "").toLowerCase().includes(kw.toLowerCase())
  );

  const prompt = `Analyze this ${item.platform} content and provide a structured summary.

Title: ${item.title}
Platform: ${item.platform}
Author: ${item.author ?? "Unknown"}
URL: ${item.url}
${item.rawText ? `Content: ${item.rawText.slice(0, 2000)}` : ""}

Focus on AI, technology, product, startup relevance.
Priority keywords present: ${hasPriorityKeyword ? "YES - boost importance score" : "NO"}.
Importance scoring: official announcements (0-25), technical utility (0-20), market impact (0-20), AI/builder relevance (0-20), novelty (0-15).`;

  try {
    const result = await generateObject({
      model: anthropic("claude-haiku-4-5-20251001"),
      schema: SummarySchema,
      prompt,
    });

    await db
      .update(contentItems)
      .set({
        summary: result.object.summary,
        oneLine: result.object.oneLine,
        tags: result.object.tags,
        importanceScore: result.object.importanceScore + (hasPriorityKeyword ? 10 : 0),
        urgencyScore: result.object.urgencyScore,
        noveltyScore: result.object.noveltyScore,
        updatedAt: new Date(),
      })
      .where(eq(contentItems.id, item.id));
  } catch (err) {
    console.error("Summarize error:", err);
  }
}

export async function summarizeUnsummarized(limit = 20): Promise<number> {
  const items = await db
    .select()
    .from(contentItems)
    .where(isNull(contentItems.summary))
    .limit(limit);

  for (const item of items) {
    await summarizeItem(item);
  }

  return items.length;
}
