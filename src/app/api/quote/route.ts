import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/api";
import { buildQuoteEmail, type QuoteEmailLine } from "@/lib/email/quote-email";
import { getEmailConfig } from "@/lib/email/resend";
import { getProductById } from "@/lib/products";
import { quoteRequestSchema, type QuoteApiResponse } from "@/lib/validations";

const MAX_BODY_BYTES = 32 * 1024; // a 200-line quote is well under 20 KB

const FAIL_MESSAGE = "We could not submit your request. Please try again or contact us directly.";

function reply(status: number, success: boolean, message: string) {
  return NextResponse.json<QuoteApiResponse>({ success, message }, { status });
}

export async function POST(request: Request) {
  // 1. Size and JSON checks
  const read = await readJsonBody(request, MAX_BODY_BYTES);
  if (!read.ok) return reply(read.status, false, read.status === 413 ? "Request is too large." : "Invalid request.");
  const body = read.body;

  // 2. Validate shape, customer fields and quantities
  const parsed = quoteRequestSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return reply(422, false, first?.message ?? "Please check the form and try again.");
  }
  const { customer, items, submissionId, fax } = parsed.data;

  // 3. Honeypot: pretend success so bots do not retry, but send nothing.
  if (fax) {
    console.warn("[quote] honeypot triggered, submission ignored");
    return reply(200, true, "Your quotation request has been submitted successfully.");
  }

  // 4. Resolve products from the real catalogue (never trust names/SKUs from the browser)
  const quantities = new Map<string, number>();
  for (const item of items) {
    quantities.set(item.productId, (quantities.get(item.productId) ?? 0) + item.quantity);
  }

  const lines: QuoteEmailLine[] = [];
  for (const [productId, quantity] of quantities) {
    const product = getProductById(productId);
    if (!product) {
      return reply(
        422,
        false,
        "One or more products in your list are no longer available. Please review your quote list.",
      );
    }
    lines.push({ name: product.name, sku: product.sku, quantity });
  }

  // 5. Email configuration
  const config = getEmailConfig();
  if (!config) {
    console.error("[quote] email is not configured (RESEND_API_KEY, EMAIL_FROM or QUOTE_RECEIVER_EMAIL missing)");
    return reply(500, false, FAIL_MESSAGE);
  }

  // 6. Send through Resend
  const { subject, html, text } = buildQuoteEmail({
    customer,
    lines,
    submittedAt: new Date(),
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  });

  try {
    const { data, error } = await config.resend.emails.send(
      {
        from: config.from,
        to: [config.to],
        replyTo: customer.email,
        subject,
        html,
        text,
        tags: [{ name: "type", value: "quote_request" }],
      },
      // Same submissionId = same email: a retry after a network error cannot create a duplicate.
      { idempotencyKey: `quote-${submissionId}` },
    );

    if (error || !data) {
      console.error("[quote] Resend rejected the email:", error?.name ?? "unknown", error?.message ?? "");
      return reply(502, false, FAIL_MESSAGE);
    }

    console.info(`[quote] sent ${data.id}: ${lines.length} products`);
    return reply(200, true, "Your quotation request has been submitted successfully.");
  } catch (err) {
    console.error("[quote] Resend request failed:", err instanceof Error ? err.name : "unknown");
    return reply(502, false, FAIL_MESSAGE);
  }
}
