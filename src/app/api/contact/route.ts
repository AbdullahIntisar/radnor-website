import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/api";
import { buildContactEmail } from "@/lib/email/contact-email";
import { getEmailConfig } from "@/lib/email/resend";
import { contactRequestSchema, type ApiResponse } from "@/lib/validations";

const MAX_BODY_BYTES = 16 * 1024;

const SUCCESS_MESSAGE = "Thank you. Your message has been sent.";
const FAIL_MESSAGE = "We could not send your message. Please try again or contact us directly.";

function reply(status: number, success: boolean, message: string) {
  return NextResponse.json<ApiResponse>({ success, message }, { status });
}

export async function POST(request: Request) {
  // 1. Size and JSON checks
  const read = await readJsonBody(request, MAX_BODY_BYTES);
  if (!read.ok) return reply(read.status, false, read.status === 413 ? "Request is too large." : "Invalid request.");

  // 2. Validate
  const parsed = contactRequestSchema.safeParse(read.body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return reply(422, false, first?.message ?? "Please check the form and try again.");
  }
  const { contact, submissionId, fax } = parsed.data;

  // 3. Honeypot: pretend success, send nothing
  if (fax) {
    console.warn("[contact] honeypot triggered, submission ignored");
    return reply(200, true, SUCCESS_MESSAGE);
  }

  // 4. Email configuration (same inbox as quote requests)
  const config = getEmailConfig();
  if (!config) {
    console.error("[contact] email is not configured (RESEND_API_KEY, EMAIL_FROM or QUOTE_RECEIVER_EMAIL missing)");
    return reply(500, false, FAIL_MESSAGE);
  }

  // 5. Send through Resend
  const { subject, html, text } = buildContactEmail({
    contact,
    submittedAt: new Date(),
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  });

  try {
    const { data, error } = await config.resend.emails.send(
      {
        from: config.from,
        to: [config.to],
        replyTo: contact.email,
        subject,
        html,
        text,
        tags: [{ name: "type", value: "contact_enquiry" }],
      },
      { idempotencyKey: `contact-${submissionId}` },
    );

    if (error || !data) {
      console.error("[contact] Resend rejected the email:", error?.name ?? "unknown", error?.message ?? "");
      return reply(502, false, FAIL_MESSAGE);
    }

    console.info(`[contact] sent ${data.id}`);
    return reply(200, true, SUCCESS_MESSAGE);
  } catch (err) {
    console.error("[contact] Resend request failed:", err instanceof Error ? err.name : "unknown");
    return reply(502, false, FAIL_MESSAGE);
  }
}
