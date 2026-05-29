import { NextRequest, NextResponse } from "next/server";
import { isDbConnected } from "@/db/client";
import { generateBriefing } from "@/lib/ai/generateBriefing";
import { z } from "zod";

const schema = z.object({
  type: z.enum(["morning", "evening", "weekly"]),
  date: z.string().optional(),
  sendEmail: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  if (!isDbConnected()) {
    return NextResponse.json(
      { ok: false, error: "DATABASE_URL not configured" },
      { status: 503 }
    );
  }

  try {
    const body = schema.parse(await req.json());
    const result = await generateBriefing(body.type);
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
