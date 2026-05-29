import { generateText } from "ai";
import { createAnthropic } from "@ai-sdk/anthropic";
import { db } from "@/db/client";
import { contentItems, briefings } from "@/db/schema";
import { gte, desc } from "drizzle-orm";
import type { ContentItem } from "@/db/schema";

const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

type BriefingType = "morning" | "evening" | "weekly";

const MORNING_TEMPLATE = `# 오늘의 AI 흐름

## 1. 반드시 볼 것
- ...

## 2. 공식 업데이트
- ...

## 3. 빌더/제품 인사이트
- ...

## 4. 나중에 볼 영상
- ...

## 5. 오늘의 판단
오늘은 무엇을 봐야 하는가?`;

const EVENING_TEMPLATE = `# 오늘 놓치면 안 되는 AI 흐름

## 1. 오늘의 핵심 변화
- ...

## 2. 읽을 가치 있는 글
- ...

## 3. 볼 만한 영상
- ...

## 4. 내일 확인할 것
- ...

## 5. 개인 메모
- ...`;

const WEEKLY_TEMPLATE = `# 이번 주 AI 흐름 요약

## 1. 모델/플랫폼 변화
## 2. AI 코딩 생태계
## 3. 스타트업/제품 전략
## 4. 빌더들이 반복해서 말한 것
## 5. 다음 주 관찰 포인트`;

export async function generateBriefing(type: BriefingType): Promise<{
  id: string;
  title: string;
  bodyMarkdown: string;
}> {
  const hourRange = type === "weekly" ? 168 : 24;
  const since = new Date(Date.now() - hourRange * 60 * 60 * 1000);

  const items = await db
    .select()
    .from(contentItems)
    .where(gte(contentItems.fetchedAt, since))
    .orderBy(desc(contentItems.importanceScore), desc(contentItems.fetchedAt))
    .limit(20);

  const title =
    type === "morning"
      ? `Morning Brief — ${new Date().toLocaleDateString("ko-KR")}`
      : type === "evening"
        ? `Evening Brief — ${new Date().toLocaleDateString("ko-KR")}`
        : `Weekly Digest — Week of ${new Date().toLocaleDateString("ko-KR")}`;

  if (items.length === 0) {
    const bodyMarkdown = "수집된 시그널이 없습니다. Capture Signals를 먼저 실행해주세요.";
    const [briefing] = await db
      .insert(briefings)
      .values({ type, title, bodyMarkdown, itemIds: [], status: "draft" })
      .returning();
    return { id: briefing.id, title: briefing.title, bodyMarkdown: briefing.bodyMarkdown };
  }

  const hasValidApiKey =
    !!process.env.ANTHROPIC_API_KEY &&
    !process.env.ANTHROPIC_API_KEY.includes("xxxxxxxxxxxx");

  if (!hasValidApiKey) {
    const bodyMarkdown = buildFallbackBriefing(type, items);
    const [briefing] = await db
      .insert(briefings)
      .values({ type, title, bodyMarkdown, itemIds: items.map((i) => i.id), status: "draft" })
      .returning();
    return { id: briefing.id, title: briefing.title, bodyMarkdown: briefing.bodyMarkdown };
  }

  const itemSummary = items
    .map(
      (item) =>
        `[${item.platform.toUpperCase()}] ${item.title} (score: ${item.importanceScore})\nSummary: ${item.oneLine ?? item.summary ?? "No summary"}\nURL: ${item.url}`
    )
    .join("\n\n");

  const template =
    type === "morning"
      ? MORNING_TEMPLATE
      : type === "evening"
        ? EVENING_TEMPLATE
        : WEEKLY_TEMPLATE;

  const { text } = await generateText({
    model: anthropic("claude-haiku-4-5-20251001"),
    prompt: `You are creating a ${type} AI intelligence briefing for a Korean AI/builder professional.

Here are today's top signals (sorted by importance):
${itemSummary}

Fill in this template with the actual content from the signals above. Be concise and actionable. Use Korean for body text.

${template}`,
  });

  const [briefing] = await db
    .insert(briefings)
    .values({
      type,
      title,
      bodyMarkdown: text,
      itemIds: items.map((i) => i.id),
      status: "draft",
    })
    .returning();

  return { id: briefing.id, title: briefing.title, bodyMarkdown: briefing.bodyMarkdown };
}

function buildFallbackBriefing(type: string, items: ContentItem[]): string {
  const byPlatform: Record<string, ContentItem[]> = {};
  for (const item of items) {
    (byPlatform[item.platform] ??= []).push(item);
  }

  const sections = Object.entries(byPlatform).map(([platform, list]) => {
    const label = platform === "youtube" ? "영상" : platform === "newsletter" ? "뉴스레터" : platform === "x" ? "X/트위터" : "기타";
    const lines = list
      .slice(0, 5)
      .map((i) => `- [${i.title}](${i.url})${i.author ? ` — ${i.author}` : ""}`)
      .join("\n");
    return `## ${label}\n${lines}`;
  });

  const header =
    type === "morning"
      ? "# 오늘의 AI 흐름\n\n> AI 키 미설정 — 아이템 목록으로 대체합니다."
      : type === "evening"
        ? "# 오늘 놓치면 안 되는 AI 흐름\n\n> AI 키 미설정 — 아이템 목록으로 대체합니다."
        : "# 이번 주 AI 흐름 요약\n\n> AI 키 미설정 — 아이템 목록으로 대체합니다.";

  return [header, ...sections].join("\n\n");
}
