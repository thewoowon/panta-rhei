import { NextRequest, NextResponse } from "next/server";
import { isDbConnected } from "@/db/client";
import { collectAll } from "@/lib/collectors/collectAll";

export async function POST(req: NextRequest) {
  if (!isDbConnected()) {
    return NextResponse.json(
      { ok: false, error: "DATABASE_URL not configured" },
      { status: 503 }
    );
  }

  try {
    const body = await req.json().catch(() => ({}));
    const { sourceIds, force } = body;

    const result = await collectAll(sourceIds);

    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
