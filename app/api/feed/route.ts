import { NextResponse } from "next/server";
import { db } from "@/db/client";
import { contentItems, sources } from "@/db/schema";
import { desc, gte, eq, count, and, isNotNull, sql } from "drizzle-orm";
import { isDbConnected } from "@/db/client";

export async function GET() {
  if (!isDbConnected()) {
    return NextResponse.json({ ok: false, error: "No database" }, { status: 503 });
  }

  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

  const [statsRows, activeSources, recentItems] = await Promise.all([
    db
      .select({
        total: count(),
        critical: sql<number>`sum(case when importance_score >= 80 then 1 else 0 end)`,
        summarized: sql<number>`sum(case when summary is not null then 1 else 0 end)`,
      })
      .from(contentItems)
      .where(gte(contentItems.fetchedAt, since)),

    db
      .select({ count: count() })
      .from(sources)
      .where(eq(sources.status, "active")),

    db
      .select({
        id: contentItems.id,
        platform: contentItems.platform,
        title: contentItems.title,
        author: contentItems.author,
        oneLine: contentItems.oneLine,
        summary: contentItems.summary,
        url: contentItems.url,
        thumbnailUrl: contentItems.thumbnailUrl,
        publishedAt: contentItems.publishedAt,
        fetchedAt: contentItems.fetchedAt,
        importanceScore: contentItems.importanceScore,
        tags: contentItems.tags,
        status: contentItems.status,
      })
      .from(contentItems)
      .where(gte(contentItems.fetchedAt, since))
      .orderBy(desc(contentItems.importanceScore), desc(contentItems.fetchedAt))
      .limit(30),
  ]);

  const stats = statsRows[0];

  return NextResponse.json({
    ok: true,
    stats: {
      signals: Number(stats?.total ?? 0),
      critical: Number(stats?.critical ?? 0),
      summarized: Number(stats?.summarized ?? 0),
      activeSources: Number(activeSources[0]?.count ?? 0),
    },
    items: recentItems,
  });
}
