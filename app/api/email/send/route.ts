import { NextRequest, NextResponse } from "next/server";
import { sendEmail, markdownToHtml } from "@/lib/email/resend";
import { z } from "zod";

const schema = z.object({
  to: z.string().email().optional(),
  subject: z.string(),
  markdown: z.string(),
  type: z.enum(["briefing", "manual"]),
  briefingId: z.string().uuid().optional(),
});

export async function POST(req: NextRequest) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ ok: false, error: "RESEND_API_KEY not configured" }, { status: 503 });
  }

  try {
    const body = schema.parse(await req.json());
    const to = body.to ?? process.env.BRIEFING_TO_EMAIL;

    if (!to) {
      return NextResponse.json({ ok: false, error: "No recipient email configured" }, { status: 400 });
    }

    const html = buildEmailHtml(body.subject, markdownToHtml(body.markdown));
    const result = await sendEmail({ to, subject: body.subject, html, briefingId: body.briefingId });

    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

function buildEmailHtml(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #03040a; color: #e2e8f0; margin: 0; padding: 0; }
    .container { max-width: 640px; margin: 0 auto; padding: 32px 24px; }
    .header { border-bottom: 1px solid rgba(103,232,249,0.2); padding-bottom: 16px; margin-bottom: 24px; }
    .brand { font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase; color: #67e8f9; font-family: monospace; }
    h1 { font-size: 24px; font-weight: 700; color: #f8fafc; margin: 8px 0 4px; }
    h2 { font-size: 16px; font-weight: 600; color: #38bdf8; margin: 20px 0 8px; }
    h3 { font-size: 14px; font-weight: 600; color: #a78bfa; }
    p { font-size: 14px; line-height: 1.7; color: #cbd5e1; }
    ul { padding-left: 20px; }
    li { font-size: 14px; line-height: 1.7; color: #cbd5e1; margin-bottom: 4px; }
    .footer { margin-top: 32px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.06); font-size: 11px; color: #475569; font-family: monospace; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">PANTA RHEI — Intelligence Navigation</div>
      <h1>${title}</h1>
      <p style="margin:0;font-size:12px;color:#64748b;">${new Date().toLocaleString("ko-KR")}</p>
    </div>
    <div>${bodyHtml}</div>
    <div class="footer">
      모든 것은 흐른다. 중요한 것은 매일 흐름의 방향을 놓치지 않는 것이다.<br>
      Panta Rhei — AI Intelligence Navigation System
    </div>
  </div>
</body>
</html>`;
}
