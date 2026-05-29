import { db } from "@/db/client";
import { sources, contentItems } from "@/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { collectNewsletter } from "./collectNewsletter";
import { collectYoutube } from "./collectYoutube";
import type { Source, NewContentItem } from "@/db/schema";

export interface CollectResult {
  collectedCount: number;
  insertedCount: number;
  skippedCount: number;
}

async function collectSource(source: Source): Promise<NewContentItem[]> {
  switch (source.platform) {
    case "newsletter":
      return collectNewsletter(source);
    case "youtube":
      return collectYoutube(source);
    default:
      return [];
  }
}

export async function collectAll(sourceIds?: string[]): Promise<CollectResult> {
  const activeSources = await db
    .select()
    .from(sources)
    .where(
      sourceIds?.length
        ? and(eq(sources.status, "active"), sql`${sources.id} = ANY(${sourceIds})`)
        : eq(sources.status, "active")
    );

  let collectedCount = 0;
  let insertedCount = 0;
  let skippedCount = 0;

  for (const source of activeSources) {
    const items = await collectSource(source);
    collectedCount += items.length;

    for (const item of items) {
      try {
        await db
          .insert(contentItems)
          .values(item)
          .onConflictDoNothing({ target: contentItems.url });
        insertedCount++;
      } catch {
        skippedCount++;
      }
    }

    await db
      .update(sources)
      .set({ lastFetchedAt: new Date(), updatedAt: new Date() })
      .where(eq(sources.id, source.id));
  }

  return { collectedCount, insertedCount, skippedCount };
}
