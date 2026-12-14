"use client";

import { useState } from "react";

import { AddToQuoteButton } from "@/components/quotation/AddToQuoteButton";
import { QuantityInput } from "@/components/quotation/QuantityInput";
import { whatsappUrl } from "@/lib/whatsapp";
import type { ProductListItem, ProductVariant } from "@/types/product";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { cn } from "@/lib/utils";
import { ProductImage } from "@/components/media/ProductImage";
import { useProductSelection } from "./ProductSelection";

type ItemCodeTableProps = {
  product: ProductListItem;
  variants: ProductVariant[];
  /** Item code → index of the gallery image that shows it. */
  imageIndex?: Record<string, number>;
  /** The product's gallery images (for the small picture on each row). */
  images?: string[];
};

/**
 * One row per item code under the same picture. Each code has its own quantity and
 * goes into the quote list as a separate line (quote id = item code).
 */
export function ItemCodeTable({ product, variants, imageIndex = {}, images = [] }: ItemCodeTableProps) {
  const { selectedSku, selectCode } = useProductSelection();
  // Only worth pointing out when the codes really have different pictures.
  const hasOwnPictures = new Set(Object.values(imageIndex)).size > 1;
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const qty = (sku: string) => quantities[sku] ?? 1;

  return (
    <div className="rounded-lg border border-line">
      <div className="flex items-baseline justify-between border-b border-line bg-surface px-4 py-3">
        <h2 className="text-sm font-semibold text-ink">Choose item code</h2>
        <p className="text-xs text-muted">
          {variants.length} options{hasOwnPictures && " · click a code to view it"}
        </p>
      </div>
      <ul className="divide-y divide-line">
        {variants.map((v) => (
          <li
            key={v.sku}
            className={cn(
              "flex flex-col gap-3 border-l-2 px-4 py-3 transition-colors sm:flex-row sm:items-center",
              selectedSku === v.sku ? "border-l-brand bg-brand/5" : "border-l-transparent",
            )}
          >
            <button
              type="button"
              onClick={() => selectCode(v.sku, imageIndex[v.sku])}
              aria-pressed={selectedSku === v.sku}
              className="group flex min-w-0 flex-1 items-center gap-3 text-left"
            >
              {hasOwnPictures && (
                <span
                  className={cn(
                    "relative size-14 shrink-0 overflow-hidden rounded border bg-white transition-colors",
                    selectedSku === v.sku ? "border-brand" : "border-line group-hover:border-brand/50",
                  )}
                >
                  <ProductImage src={images[imageIndex[v.sku] ?? 0]} alt="" sizes="56px" className="p-0.5" />
                </span>
              )}
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-ink group-hover:text-brand">{v.sku}</span>
                {v.description ? (
                  <span className="block text-sm text-ink/80">{v.description}</span>
                ) : (
                  hasOwnPictures && <span className="block text-xs text-muted">See picture for pattern</span>
                )}
              </span>
            </button>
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
          href={whatsappUrl(`Hello Radnor, I would like to ask about ${product.name}.`)}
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
