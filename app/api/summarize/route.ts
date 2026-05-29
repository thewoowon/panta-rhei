import { NextRequest, NextResponse } from "next/server";
import { isDbConnected } from "@/db/client";
import { summarizeUnsummarized } from "@/lib/ai/summarizeContent";

export async function POST(req: NextRequest) {
  if (!isDbConnected()) {
    return NextResponse.json({ ok: false, error: "DATABASE_URL not configured" }, { status: 503 });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ ok: false, error: "ANTHROPIC_API_KEY not configured" }, { status: 503 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const limit = body.limit ?? 20;
    const summarizedCount = await summarizeUnsummarized(limit);
    return NextResponse.json({ ok: true, summarizedCount });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
