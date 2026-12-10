"use client";

import NextLink from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, ClipboardList, X } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { ProductImage } from "@/components/media/ProductImage";
import { useHydrated, useQuote, useQuoteDrawer } from "@/hooks/useQuote";
import { quoteWhatsappMessage } from "@/lib/quotation";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";
import { QuantityInput } from "./QuantityInput";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

/** Slide-in quote list opened from the header icon or after "Add to Quote" on a product page. */
export function QuoteDrawer() {
  const hydrated = useHydrated();
  const { isOpen, close } = useQuoteDrawer();
  const { items, count, totalUnits, setQuantity, remove } = useQuote();
  const closeRef = useRef<HTMLButtonElement>(null);

  // Escape closes, page behind does not scroll, focus moves into the panel.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      previous?.focus?.();
    };
  }, [isOpen, close]);

  if (!hydrated) return null;

  return (
    <div className={cn("fixed inset-0 z-[60]", !isOpen && "pointer-events-none")} aria-hidden={!isOpen}>
      {/* Backdrop */}
      <div
        onClick={close}
        className={cn("absolute inset-0 bg-navy/40 transition-opacity duration-300", isOpen ? "opacity-100" : "opacity-0")}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-drawer-title"
        inert={!isOpen}
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white transition-[translate,box-shadow] duration-300 ease-out",
          isOpen ? "translate-x-0 shadow-2xl" : "translate-x-full",
        )}
      >
        <header className="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <h2 id="quote-drawer-title" className="text-xl font-bold text-ink">
              Your quote list
            </h2>
            {count > 0 && (
              <p className="mt-0.5 text-xs text-muted">
                {count} {count === 1 ? "product" : "products"} · {totalUnits.toLocaleString("en-US")} units
              </p>
            )}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close quote list"
            className="flex size-10 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-brand hover:text-brand"
          >
            <X className="size-5" aria-hidden />
          </button>
        </header>

        {count === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ClipboardList className="size-10 text-muted/60" aria-hidden />
            <p className="mt-4 font-semibold text-ink">Your quote list is empty</p>
            <p className="mt-2 text-sm text-muted">
              Add the instruments you need from the catalogue, then send us one request for all of them.
            </p>
            <ButtonLink href="/products" onClick={close} className="mt-6">
              Browse Products
            </ButtonLink>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <p className="text-sm leading-relaxed text-muted">
                Add the instruments you need and set quantities. We reply with prices, lead time and shipping terms.
              </p>
              <ul className="mt-4 divide-y divide-line">
                {items.map((item) => (
                  <li key={item.productId} className="flex gap-3 py-4">
                    <NextLink
                      href={item.href}
                      onClick={close}
                      className="relative size-16 shrink-0 overflow-hidden rounded-md border border-line bg-surface"
                    >
                      <ProductImage src={item.image} alt={item.name} sizes="64px" className="p-1.5" />
                    </NextLink>
                    <div className="min-w-0 flex-1">
                      <NextLink
                        href={item.href}
                        onClick={close}
                        className="line-clamp-2 text-sm font-semibold leading-snug text-ink underline-offset-2 hover:text-brand hover:underline"
                      >
                        {item.name}
                      </NextLink>
                      <p className="mt-0.5 text-xs text-muted">Item code {item.sku}</p>
                      <div className="mt-2 flex items-center justify-between gap-3">
                        <QuantityInput
                          size="sm"
                          label={`Quantity for ${item.name}`}
                          value={item.quantity}
                          onChange={(q) => setQuantity(item.productId, q)}
                        />
                        <button
                          type="button"
                          onClick={() => remove(item.productId)}
                          className="text-xs font-medium text-muted underline underline-offset-2 transition-colors hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="space-y-3 border-t border-line bg-surface px-6 py-5">
              <ButtonLink href="/quote" onClick={close} size="lg" className="w-full">
                Continue to quote request
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <a
                href={whatsappUrl(quoteWhatsappMessage(items))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[#25D366]/50 bg-white text-sm font-semibold text-[#128C7E] transition-colors hover:bg-[#25D366]/10"
              >
                <WhatsAppIcon className="size-4" />
                Send list on WhatsApp
              </a>
              <p className="text-xs leading-relaxed text-muted">
                Need something that is not listed? Add it in the notes on the next step.
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
