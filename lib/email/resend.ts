import { Resend } from "resend";
import { db } from "@/db/client";
import { emailLogs } from "@/db/schema";
import { isDbConnected } from "@/db/client";

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  briefingId?: string;
}

export async function sendEmail(options: SendEmailOptions): Promise<{
  ok: boolean;
  messageId?: string;
  error?: string;
}> {
  if (!process.env.RESEND_API_KEY) {
    return { ok: false, error: "RESEND_API_KEY not set" };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? "briefing@resend.dev",
      to: options.to,
      subject: options.subject,
      html: options.html,
    });

    if (error) {
      if (isDbConnected()) {
        await db.insert(emailLogs).values({
          briefingId: options.briefingId,
          subject: options.subject,
          recipient: options.to,
          status: "failed",
          errorMessage: error.message,
        });
      }
      return { ok: false, error: error.message };
    }

    if (isDbConnected()) {
      await db.insert(emailLogs).values({
        briefingId: options.briefingId,
        subject: options.subject,
        recipient: options.to,
        resendMessageId: data?.id,
        status: "sent",
        sentAt: new Date(),
      });
    }

    return { ok: true, messageId: data?.id };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return { ok: false, error: message };
  }
}

export function markdownToHtml(markdown: string): string {
  return markdown
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^\- (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>\n?)+/g, "<ul>$&</ul>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\n\n/g, "</p><p>")
    .replace(/^(?!<[hul])(.+)$/gm, "<p>$1</p>");
}
