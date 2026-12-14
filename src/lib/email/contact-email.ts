import "server-only";
import type { ContactInput } from "@/lib/validations";
import { EMAIL_COLORS as c, detailRows, emailShell, esc, formatEmailDate } from "./shared";

type ContactEmailInput = {
  contact: ContactInput;
  /** File name of the optional drawing/photo, sent as an email attachment. */
  attachmentName?: string;
  submittedAt: Date;
  siteUrl?: string;
};

export function buildContactEmail({ contact, attachmentName, submittedAt, siteUrl }: ContactEmailInput) {
  const from = contact.companyName ? `${contact.fullName} (${contact.companyName})` : contact.fullName;
  const subject = `Website Enquiry — ${from}${attachmentName ? " (with attachment)" : ""}`;
  const when = formatEmailDate(submittedAt);

  const rows: [string, string][] = [
    ["Full name", contact.fullName],
    ...(contact.companyName ? [["Company", contact.companyName] as [string, string]] : []),
    ["Email", contact.email],
    ...(contact.phone ? [["Phone", contact.phone] as [string, string]] : []),
    ...(contact.country ? [["Country", contact.country] as [string, string]] : []),
    ...(attachmentName ? [["Attachment", `${attachmentName} (attached to this email)`] as [string, string]] : []),
  ];

  const html = emailShell({
    title: subject,
    body: `
      <h1 style="margin:0 0 4px;font-size:20px;color:${c.brand};">New Website Enquiry</h1>
      <p style="margin:0 0 20px;font-size:13px;color:${c.muted};">Contact form · ${esc(when)}</p>

      <h2 style="margin:0 0 8px;font-size:15px;color:${c.navy};">From</h2>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${detailRows(rows)}</table>

      <h2 style="margin:28px 0 8px;font-size:15px;color:${c.navy};">Message</h2>
      <div style="padding:14px 16px;background:${c.surface};border-left:3px solid ${c.gold};font-size:14px;line-height:1.6;color:${c.navy};white-space:pre-wrap;">${esc(contact.message)}</div>

      <p style="margin:28px 0 0;font-size:13px;color:${c.muted};">Reply to this email to answer ${esc(contact.fullName)} directly.</p>`,
    footer: `Submitted ${esc(when)} · Source: RADNOR website contact page${siteUrl ? ` (${esc(siteUrl)})` : ""}`,
  });

  const text = [
    "RADNOR — New Website Enquiry",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message",
    contact.message,
    "",
    `Submitted: ${when}`,
    "Source: RADNOR website contact page",
  ].join("\n");

  return { subject, html, text };
}
