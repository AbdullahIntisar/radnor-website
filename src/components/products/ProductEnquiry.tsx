"use client";

import { useState } from "react";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { Button } from "@/components/common/Button";
import { whatsappUrl } from "@/lib/whatsapp";

const MIN = 1;
const MAX = 100000;

type ProductEnquiryProps = {
  name: string;
  sku: string;
};

/** Quantity picker, Add to Quote and WhatsApp enquiry on the product page. */
export function ProductEnquiry({ name, sku }: ProductEnquiryProps) {
  const [quantity, setQuantity] = useState(MIN);

  const setSafe = (value: number) => {
    if (Number.isNaN(value)) return setQuantity(MIN);
    setQuantity(Math.min(MAX, Math.max(MIN, Math.round(value))));
  };

  const message = `Hello Radnor, I would like a quotation for:\n\n${name} (SKU: ${sku})\nQuantity: ${quantity}\n\nPlease share price and lead time.`;

  return (
    <div className="rounded-lg border border-line bg-surface p-5">
      <label htmlFor="quantity" className="text-sm font-semibold text-ink">
        Quantity
      </label>
      <div className="mt-2 flex flex-wrap gap-3">
        <div className="flex h-11 items-center rounded-md border border-line bg-white">
          <button
            type="button"
            onClick={() => setSafe(quantity - 1)}
            aria-label="Decrease quantity"
            className="flex h-full w-11 items-center justify-center text-ink transition-colors hover:text-brand disabled:opacity-40"
            disabled={quantity <= MIN}
          >
            <Minus className="size-4" aria-hidden />
          </button>
          <input
            id="quantity"
            type="number"
            inputMode="numeric"
            min={MIN}
            max={MAX}
            value={quantity}
            onChange={(e) => setSafe(e.target.valueAsNumber)}
            className="h-full w-20 border-x border-line text-center text-sm font-semibold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <button
            type="button"
            onClick={() => setSafe(quantity + 1)}
            aria-label="Increase quantity"
            className="flex h-full w-11 items-center justify-center text-ink transition-colors hover:text-brand"
          >
            <Plus className="size-4" aria-hidden />
          </button>
        </div>

        {/* Wired to the quote cart in Phase 4 */}
        <Button className="flex-1 whitespace-nowrap">
          <Plus className="size-4" aria-hidden />
          Add to Quote
        </Button>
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
      <p className="mt-3 text-xs text-muted">
        Prices are shared on quotation. No payment is taken online.
      </p>
    </div>
  );
}
