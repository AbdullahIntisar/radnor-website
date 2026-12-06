import NextLink from "next/link";
import { ProductImage } from "@/components/media/ProductImage";
import { AddToQuoteButton } from "@/components/quotation/AddToQuoteButton";
import type { ProductListItem } from "@/types/product";

/**
 * "Other sizes and versions": products from the same subcategory.
 * When the client's Excel arrives, item-code variants of one picture will be listed here too.
 */
export function ProductVariants({ items }: { items: ProductListItem[] }) {
  if (items.length === 0) return null;

  return (
    <section className="mt-8">
      <h2 className="text-sm font-semibold text-ink">Other sizes and versions</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 rounded-md border border-line bg-white p-2.5">
            <NextLink href={item.href} className="relative size-14 shrink-0 overflow-hidden rounded bg-surface">
              <ProductImage src={item.image} alt={item.name} sizes="56px" className="p-1" />
            </NextLink>
            <div className="min-w-0 flex-1">
              <NextLink
                href={item.href}
                className="line-clamp-2 text-sm font-semibold leading-snug text-ink transition-colors hover:text-brand"
              >
                {item.name}
              </NextLink>
              <p className="text-xs text-muted">{item.sku}</p>
            </div>
            {item.codeCount > 1 ? (
              <NextLink href={item.href} className="shrink-0 text-xs font-semibold text-brand hover:underline">
                {item.codeCount} codes
              </NextLink>
            ) : (
              <AddToQuoteButton item={item} size="sm" label="Quote" className="h-8 shrink-0 gap-1 px-2.5 text-xs" />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
