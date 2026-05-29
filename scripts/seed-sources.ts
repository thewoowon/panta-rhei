import "dotenv/config";
import { db } from "../db/client";
import { sources } from "../db/schema";
import { initialSources } from "../config/sources";
import { sql } from "drizzle-orm";

async function seed() {
  console.log("Seeding sources...");

  for (const source of initialSources) {
    await db
      .insert(sources)
      .values(source)
      .onConflictDoNothing();
  }

  const count = await db.select({ count: sql<number>`count(*)` }).from(sources);
  console.log(`Done. Total sources: ${count[0].count}`);
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
