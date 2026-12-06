import "server-only";

/** Brand colours for email (inline CSS only; email clients ignore stylesheets). */
export const EMAIL_COLORS = {
  brand: "#1f3f94",
  gold: "#b58a1e",
  goldBright: "#d4a72c",
  navy: "#0f1b33",
  muted: "#5b6475",
  line: "#e3e6ed",
  surface: "#f8f9fb",
} as const;

/** Escapes visitor text before it is placed into HTML. */
export function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** "6 Dec 2026, 14:31 (PKT)" */
export function formatEmailDate(date: Date): string {
  return (
    new Intl.DateTimeFormat("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Karachi",
    }).format(date) + " (PKT)"
  );
}

/** Label / value rows for a details table. Values are escaped here. */
export function detailRows(rows: [string, string][]): string {
  const c = EMAIL_COLORS;
  return rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:6px 0;color:${c.muted};font-size:13px;width:140px;vertical-align:top;">${label}</td>
          <td style="padding:6px 0;color:${c.navy};font-size:14px;font-weight:600;">${esc(value)}</td>
        </tr>`,
    )
    .join("");
}

/** Wraps already-built body HTML in the RADNOR email frame (navy header, footer line). */
export function emailShell({ title, body, footer }: { title: string; body: string; footer: string }): string {
  const c = EMAIL_COLORS;
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#f1f3f7;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f3f7;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border-radius:8px;overflow:hidden;">
        <tr><td style="background:${c.navy};padding:20px 28px;">
          <div style="font-size:20px;font-weight:700;letter-spacing:3px;color:#ffffff;">RADNOR</div>
          <div style="font-size:10px;letter-spacing:3px;color:${c.goldBright};margin-top:2px;">GENERAL TRADING</div>
        </td></tr>
        <tr><td style="padding:28px;">${body}</td></tr>
        <tr><td style="padding:16px 28px;border-top:1px solid ${c.line};font-size:12px;color:${c.muted};">${footer}</td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}
