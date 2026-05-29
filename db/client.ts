import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

function createClient() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    return null;
  }
  const client = postgres(url);
  return drizzle(client, { schema });
}

let _db: ReturnType<typeof drizzle<typeof schema>> | null = null;

function getDb() {
  if (!_db) {
    _db = createClient();
  }
  return _db;
}

export const db = new Proxy({} as NonNullable<ReturnType<typeof createClient>>, {
  get(_target, prop) {
    const client = getDb();
    if (!client) {
      throw new Error(
        "DATABASE_URL is not set. Add it to your .env.local file."
      );
    }
    return (client as unknown as Record<string | symbol, unknown>)[prop];
  },
});

export function isDbConnected(): boolean {
  return !!process.env.DATABASE_URL;
}
