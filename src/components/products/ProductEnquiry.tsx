"use client";

import { useState } from "react";

import { AddToQuoteButton } from "@/components/quotation/AddToQuoteButton";
import { QuantityInput } from "@/components/quotation/QuantityInput";
import { whatsappUrl } from "@/lib/whatsapp";
import type { ProductListItem } from "@/types/product";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

/** Quantity + Add to Quote box on the product page. Adding opens the quote list drawer. */
export function ProductEnquiry({ item }: { item: ProductListItem }) {
  const [quantity, setQuantity] = useState(1);

  // Only the product name (plus the code when there is just one): long code lists make the chat unreadable.
  const name = item.codeCount > 1 ? item.name : `${item.name} (${item.sku})`;
  const message = `Hello Radnor, I would like to ask about:\n\n${name}\nQuantity: ${quantity}\n\nPlease share price and lead time.`;

  return (
    <div className="rounded-lg border border-line bg-surface p-5">
      <div className="flex flex-col gap-3 sm:flex-row">
        <QuantityInput id="quantity" label="Quantity" value={quantity} onChange={setQuantity} />
        <AddToQuoteButton item={item} quantity={quantity} openList size="lg" label="Add to quote" className="flex-1" />
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        Quantity in pieces. Prices depend on quantity, packaging and destination; we reply with a full quotation.
      </p>
      <a
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#128C7E] hover:underline"
      >
        <WhatsAppIcon className="size-4" />
        Ask about this product on WhatsApp
      </a>
    </div>
  );
}
