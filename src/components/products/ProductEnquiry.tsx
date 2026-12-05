"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { AddToQuoteButton } from "@/components/quotation/AddToQuoteButton";
import { QuantityInput } from "@/components/quotation/QuantityInput";
import { whatsappUrl } from "@/lib/whatsapp";
import type { ProductListItem } from "@/types/product";

/** Quantity picker, Add to Quote and WhatsApp enquiry on the product page. */
export function ProductEnquiry({ item }: { item: ProductListItem }) {
  const [quantity, setQuantity] = useState(1);

  const message = `Hello Radnor, I would like a quotation for:\n\n${item.name} (SKU: ${item.sku})\nQuantity: ${quantity}\n\nPlease share price and lead time.`;

  return (
    <div className="rounded-lg border border-line bg-surface p-5">
      <label htmlFor="quantity" className="text-sm font-semibold text-ink">
        Quantity
      </label>
      <div className="mt-2 flex flex-wrap gap-3">
        <QuantityInput id="quantity" value={quantity} onChange={setQuantity} />
        <AddToQuoteButton item={item} quantity={quantity} className="flex-1" />
      </div>

      <a
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[#25D366] text-sm font-semibold text-[#128C7E] transition-colors hover:bg-[#25D366] hover:text-white"
      >
        <MessageCircle className="size-4" aria-hidden />
        Enquire on WhatsApp
      </a>
      <p className="mt-3 text-xs text-muted">Prices are shared on quotation. No payment is taken online.</p>
    </div>
  );
}
