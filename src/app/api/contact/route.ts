import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/api";
import { buildContactEmail } from "@/lib/email/contact-email";
import { getEmailConfig } from "@/lib/email/resend";
import {
  ATTACHMENT_MAX_BYTES,
  attachmentExtension,
  contactRequestSchema,
  type ApiResponse,
} from "@/lib/validations";

/** Room for a 3 MB attachment as base64 plus the form fields (Vercel's limit is 4.5 MB). */
const MAX_BODY_BYTES = 4_400_000;

/** First bytes of each allowed file type. DWG/DXF have no reliable signature, so only size and name are checked. */
const SIGNATURES: Record<string, number[][]> = {
  pdf: [[0x25, 0x50, 0x44, 0x46]],
  jpg: [[0xff, 0xd8, 0xff]],
  jpeg: [[0xff, 0xd8, 0xff]],
  png: [[0x89, 0x50, 0x4e, 0x47]],
  webp: [[0x52, 0x49, 0x46, 0x46]],
};

function looksValid(ext: string, bytes: Buffer): boolean {
  const options = SIGNATURES[ext];
  if (!options) return true;
  return options.some((sig) => sig.every((byte, i) => bytes[i] === byte));
}

/** Keeps letters, digits, dot, dash and underscore so the name is safe in an email header. */
function safeFilename(name: string): string {
  const cleaned = name.replace(/[^\w.\-]+/g, "_").replace(/_+/g, "_").slice(-120);
  return cleaned || "attachment";
}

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
  const { contact, attachment, submissionId, fax } = parsed.data;

  // 3. Honeypot: pretend success, send nothing
  if (fax) {
    console.warn("[contact] honeypot triggered, submission ignored");
    return reply(200, true, SUCCESS_MESSAGE);
  }

  // 3b. Optional attachment: decode and check real size and file type
  let file: { filename: string; content: Buffer } | undefined;
  if (attachment) {
    const content = Buffer.from(attachment.content, "base64");
    const ext = attachmentExtension(attachment.filename);
    if (content.length === 0 || content.length > ATTACHMENT_MAX_BYTES) {
      return reply(422, false, "The attachment must be smaller than 3 MB.");
    }
    if (!looksValid(ext, content)) {
      return reply(422, false, "The attachment does not look like a valid file. Please try another file.");
    }
    file = { filename: safeFilename(attachment.filename), content };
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
    attachmentName: file?.filename,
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
        ...(file ? { attachments: [file] } : {}),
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
