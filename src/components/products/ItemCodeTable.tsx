"use client";

import { useState } from "react";

import { AddToQuoteButton } from "@/components/quotation/AddToQuoteButton";
import { QuantityInput } from "@/components/quotation/QuantityInput";
import { whatsappUrl } from "@/lib/whatsapp";
import type { ProductListItem, ProductVariant } from "@/types/product";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

type ItemCodeTableProps = {
  product: ProductListItem;
  variants: ProductVariant[];
};

/**
 * One row per item code under the same picture. Each code has its own quantity and
 * goes into the quote list as a separate line (quote id = item code).
 */
export function ItemCodeTable({ product, variants }: ItemCodeTableProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const qty = (sku: string) => quantities[sku] ?? 100;

  return (
    <div className="rounded-lg border border-line">
      <div className="flex items-baseline justify-between border-b border-line bg-surface px-4 py-3">
        <h2 className="text-sm font-semibold text-ink">Choose item code</h2>
        <p className="text-xs text-muted">{variants.length} options</p>
      </div>
      <ul className="divide-y divide-line">
        {variants.map((v) => (
          <li key={v.sku} className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink">{v.sku}</p>
              {v.description && <p className="text-sm text-muted">{v.description}</p>}
            </div>
            <div className="flex items-center gap-2">
              <QuantityInput
                size="sm"
                label={`Quantity for ${v.sku}`}
                value={qty(v.sku)}
                onChange={(q) => setQuantities((all) => ({ ...all, [v.sku]: q }))}
              />
              <AddToQuoteButton
                item={{
                  ...product,
                  id: v.sku,
                  sku: v.sku,
                  name: v.description ? `${product.name}, ${v.description}` : product.name,
                }}
                quantity={qty(v.sku)}
                openList
                size="sm"
                label="Add"
                className="h-9 w-24 gap-1"
              />
            </div>
          </li>
        ))}
      </ul>
      <div className="border-t border-line px-4 py-3">
        <p className="text-xs leading-relaxed text-muted">
          Quantity in pieces. Add several codes, then send one request for all of them.
        </p>
        <a
          href={whatsappUrl(`Hello Radnor, I would like a quotation for ${product.name} (item codes ${variants.map((v) => v.sku).join(", ")}).`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#128C7E] hover:underline"
        >
          <WhatsAppIcon className="size-4" />
          Ask about this product on WhatsApp
        </a>
      </div>
    </div>
  );
}
