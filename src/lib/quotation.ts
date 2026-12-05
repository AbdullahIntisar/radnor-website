import type { QuoteItem } from "@/types/quotation";

/** Plain-text list used in WhatsApp messages and emails. */
export function formatQuoteLines(items: QuoteItem[]): string {
  return items
    .map((item, i) => `${i + 1}. ${item.name} (SKU: ${item.sku}): Qty ${item.quantity}`)
    .join("\n");
}

export function quoteWhatsappMessage(items: QuoteItem[]): string {
  return `Hello Radnor, I would like a quotation for the following products:\n\n${formatQuoteLines(items)}\n\nPlease share prices and lead times.`;
}
