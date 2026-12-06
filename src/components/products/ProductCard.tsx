import NextLink from "next/link";
import { Eye } from "lucide-react";
import { ProductImage } from "@/components/media/ProductImage";
import { ButtonLink } from "@/components/common/Button";
import { AddToQuoteButton } from "@/components/quotation/AddToQuoteButton";
import { productAlt } from "@/lib/imagekit";
import type { ProductListItem } from "@/types/product";

type ProductCardProps = {
  item: ProductListItem;
  /** Load this card's image immediately (first row of a grid, above the fold). */
  priority?: boolean;
};

export function ProductCard({ item, priority = false }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:border-brand/30 hover:shadow-lg">
      <NextLink href={item.href} className="relative block aspect-square overflow-hidden bg-surface">
        <ProductImage
          src={item.image}
          alt={productAlt(item.name, item.sku)}
          priority={priority}
          className="p-6 transition-transform duration-300 group-hover:scale-105"
        />
      </NextLink>

      <div className="flex flex-1 flex-col p-5">
        {item.categoryName && (
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-text">
            {item.categoryName}
          </p>
        )}
        <h3 className="mt-1.5 font-semibold leading-snug text-ink">
          <NextLink href={item.href} className="transition-colors hover:text-brand">
            {item.name}
          </NextLink>
        </h3>
        <p className="mt-1 text-xs text-muted">
          {item.codeCount > 1 ? `${item.codeCount} item codes · ${item.sku} …` : `Item code ${item.sku}`}
        </p>

        <div className="mt-auto flex gap-2 pt-5">
          <NextLink
            href={item.href}
            aria-label={`View ${item.name}`}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-brand hover:text-brand"
          >
            <Eye className="size-4" aria-hidden />
          </NextLink>
          {item.codeCount > 1 ? (
            // Several item codes: the customer picks sizes on the product page.
            <ButtonLink href={item.href} size="sm" className="flex-1 gap-1.5 px-2">
              Choose item code
            </ButtonLink>
          ) : (
            <AddToQuoteButton item={item} size="sm" className="flex-1 gap-1.5 px-2" />
          )}
        </div>
      </div>
    </article>
  );
}
