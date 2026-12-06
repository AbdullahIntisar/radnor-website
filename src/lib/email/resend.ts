import "server-only";
import { Resend } from "resend";

/**
 * Server-only Resend client. The `server-only` import makes the build fail
 * if this file is ever imported into a Client Component.
 */

let client: Resend | null = null;

export type EmailConfig = { from: string; to: string };

/** Returns null when env vars are missing so the API can answer with a safe error. */
export function getEmailConfig(): (EmailConfig & { resend: Resend }) | null {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const to = process.env.QUOTE_RECEIVER_EMAIL;
  if (!apiKey || !from || !to) return null;

  client ??= new Resend(apiKey);
  return { resend: client, from, to };
}
