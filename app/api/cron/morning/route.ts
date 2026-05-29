import { NextRequest, NextResponse } from "next/server";
import { collectAll } from "@/lib/collectors/collectAll";
import { summarizeUnsummarized } from "@/lib/ai/summarizeContent";
import { generateBriefing } from "@/lib/ai/generateBriefing";
import { sendEmail, markdownToHtml } from "@/lib/email/resend";
import { isDbConnected } from "@/db/client";

export async function GET(req: NextRequest) {
  const secret = req.headers.get("x-cron-secret") ?? req.nextUrl.searchParams.get("secret");
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  if (!isDbConnected()) {
    return NextResponse.json({ ok: false, error: "DB not connected" }, { status: 503 });
  }

  try {
    const collected = await collectAll();
    const summarized = await summarizeUnsummarized(30);
    const briefing = await generateBriefing("morning");

    if (process.env.BRIEFING_TO_EMAIL) {
      await sendEmail({
        to: process.env.BRIEFING_TO_EMAIL,
        subject: briefing.title,
        html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;">${markdownToHtml(briefing.bodyMarkdown)}</div>`,
        briefingId: briefing.id,
      });
    }

    return NextResponse.json({
      ok: true,
      collected: collected.collectedCount,
      inserted: collected.insertedCount,
      summarized,
      briefingId: briefing.id,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
