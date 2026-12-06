import "server-only";
import type { CustomerInput } from "@/lib/validations";
import { EMAIL_COLORS as c, detailRows, emailShell, esc, formatEmailDate } from "./shared";

export type QuoteEmailLine = { name: string; sku: string; quantity: number };

type QuoteEmailInput = {
  customer: CustomerInput;
  lines: QuoteEmailLine[];
  submittedAt: Date;
  siteUrl?: string;
};

export function buildQuoteEmail({ customer, lines, submittedAt, siteUrl }: QuoteEmailInput) {
  const subject = `New Quotation Request — ${customer.companyName}`;
  const totalUnits = lines.reduce((sum, l) => sum + l.quantity, 0);
  const when = formatEmailDate(submittedAt);

  const infoRows: [string, string][] = [
    ["Full name", customer.fullName],
    ["Company", customer.companyName],
    ["Business email", customer.email],
    ["Country", customer.country],
    ["Phone", customer.phone],
    ...(customer.website ? [["Website", customer.website] as [string, string]] : []),
    ...(customer.buyerType ? [["Buyer type", customer.buyerType] as [string, string]] : []),
    ...(customer.timeline ? [["Needed", customer.timeline] as [string, string]] : []),
    ...(customer.interests?.length ? [["Interested in", customer.interests.join(", ")] as [string, string]] : []),
  ];

  const productRows = lines
    .map(
      (l, i) => `
        <tr style="background:${i % 2 ? c.surface : "#ffffff"};">
          <td style="padding:10px 12px;border-bottom:1px solid ${c.line};font-size:14px;color:${c.navy};">${esc(l.name)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid ${c.line};font-size:13px;color:${c.muted};white-space:nowrap;">${esc(l.sku)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid ${c.line};font-size:14px;color:${c.navy};font-weight:600;text-align:right;">${l.quantity.toLocaleString("en-US")}</td>
        </tr>`,
    )
    .join("");

  const messageHtml = customer.message
    ? `<h2 style="margin:28px 0 8px;font-size:15px;color:${c.navy};">Notes</h2>
       <div style="padding:14px 16px;background:${c.surface};border-left:3px solid ${c.gold};font-size:14px;line-height:1.6;color:${c.navy};white-space:pre-wrap;">${esc(customer.message)}</div>`
    : "";

  const th = `padding:10px 12px;font-size:12px;color:#ffffff;text-transform:uppercase;letter-spacing:1px;`;

  const html = emailShell({
    title: subject,
    body: `
      <h1 style="margin:0 0 4px;font-size:20px;color:${c.brand};">New Quotation Request</h1>
      <p style="margin:0 0 20px;font-size:13px;color:${c.muted};">${lines.length} product${lines.length === 1 ? "" : "s"} · ${totalUnits.toLocaleString("en-US")} units · ${esc(when)}</p>

      <h2 style="margin:0 0 8px;font-size:15px;color:${c.navy};">Customer information</h2>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${detailRows(infoRows)}</table>

      <h2 style="margin:28px 0 8px;font-size:15px;color:${c.navy};">Requested products</h2>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${c.line};border-collapse:collapse;">
        <tr style="background:${c.brand};">
          <th align="left" style="${th}">Product</th>
          <th align="left" style="${th}">SKU</th>
          <th align="right" style="${th}">Qty</th>
        </tr>
        ${productRows}
      </table>
      ${messageHtml}

      <p style="margin:28px 0 0;font-size:13px;color:${c.muted};">Reply to this email to answer ${esc(customer.fullName)} directly.</p>`,
    footer: `Submitted ${esc(when)} · Source: RADNOR website${siteUrl ? ` (${esc(siteUrl)})` : ""}`,
  });

  const text = [
    "RADNOR — New Quotation Request",
    "",
    "Customer information",
    ...infoRows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Requested products",
    ...lines.map((l, i) => `${i + 1}. ${l.name} | SKU ${l.sku} | Qty ${l.quantity}`),
    ...(customer.message ? ["", "Notes", customer.message] : []),
    "",
    `Submitted: ${when}`,
    "Source: RADNOR website",
  ].join("\n");

  return { subject, html, text };
}
