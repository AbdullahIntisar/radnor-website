"use client";

import NextLink from "next/link";
import NextImage from "next/image";
import { ArrowLeft, ClipboardList, MessageCircle, Trash2 } from "lucide-react";
import { Button, ButtonLink } from "@/components/common/Button";
import { EmptyState } from "@/components/common/EmptyState";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { useHydrated, useQuote } from "@/hooks/useQuote";
import { quoteWhatsappMessage } from "@/lib/quotation";
import { whatsappUrl } from "@/lib/whatsapp";
import { QuantityInput } from "./QuantityInput";

/** Full quote list: edit quantities, remove items, send by WhatsApp. */
export function QuoteCart() {
  const hydrated = useHydrated();
  const { items, count, totalUnits, setQuantity, remove, clear } = useQuote();

  // Avoid flashing "empty" before the saved list is read from the browser.
  if (!hydrated) {
    return <div className="h-64 animate-pulse rounded-lg bg-surface" aria-hidden />;
  }

  if (count === 0) {
    return (
      <EmptyState
        icon={ClipboardList}
        title="Your quote list is empty"
        text="Browse the catalogue and press “Add to Quote” on the products you need. You can set quantities here before sending your request."
        action={<ButtonLink href="/products">Browse Products</ButtonLink>}
      />
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
      {/* Items */}
      <div>
        <div className="flex items-center justify-between border-b border-line pb-4">
          <h2 className="font-semibold text-ink">
            {count} {count === 1 ? "product" : "products"}
          </h2>
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Remove all products from your quote list?")) clear();
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-red-700"
          >
            <Trash2 className="size-4" aria-hidden />
            Clear list
          </button>
        </div>

        <ul className="divide-y divide-line">
          {items.map((item) => (
            <li key={item.productId} className="flex gap-4 py-5">
              <NextLink
                href={item.href}
                className="relative size-20 shrink-0 overflow-hidden rounded-md border border-line bg-surface sm:size-24"
              >
                {item.image ? (
                  <NextImage src={item.image} alt={item.name} fill sizes="96px" className="object-contain p-2" />
                ) : (
                  <ImagePlaceholder className="h-full w-full [&>svg]:size-5" />
                )}
              </NextLink>

              <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <NextLink href={item.href} className="font-semibold text-ink transition-colors hover:text-brand">
                    {item.name}
                  </NextLink>
                  <p className="mt-1 text-xs text-muted">SKU: {item.sku}</p>
                </div>

                <div className="flex items-center gap-3">
                  <QuantityInput
                    size="sm"
                    label={`Quantity for ${item.name}`}
                    value={item.quantity}
                    onChange={(q) => setQuantity(item.productId, q)}
                  />
                  <button
                    type="button"
                    onClick={() => remove(item.productId)}
                    aria-label={`Remove ${item.name}`}
                    className="flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="size-4" aria-hidden />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <NextLink
          href="/products"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Continue browsing
        </NextLink>
      </div>

      {/* Summary */}
      <aside className="h-fit rounded-lg border border-line bg-surface p-6 lg:sticky lg:top-28">
        <h2 className="font-semibold text-ink">Quotation summary</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Products</dt>
            <dd className="font-semibold text-ink">{count}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Total units</dt>
            <dd className="font-semibold text-ink">{totalUnits.toLocaleString("en-US")}</dd>
          </div>
        </dl>
        <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-muted">
          No prices or payment online. We reply with pricing, lead times and shipping options.
        </p>

        {/* "Request Quotation" form button is added in Phase 5 */}
        <a
          href={whatsappUrl(quoteWhatsappMessage(items))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#25D366] text-sm font-semibold text-white transition-colors hover:bg-[#1ebe5b]"
        >
          <MessageCircle className="size-4" aria-hidden />
          Send list on WhatsApp
        </a>
        <Button variant="outline" className="mt-3 w-full" onClick={() => window.print()}>
          Print list
        </Button>
      </aside>
    </div>
  );
}
