import NextLink from "next/link";
import NextImage from "next/image";
import { Eye } from "lucide-react";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { AddToQuoteButton } from "@/components/quotation/AddToQuoteButton";
import type { ProductListItem } from "@/types/product";

export function ProductCard({ item }: { item: ProductListItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:border-brand/30 hover:shadow-lg">
      <NextLink href={item.href} className="relative block aspect-square overflow-hidden bg-surface">
        {item.image ? (
          <NextImage
            src={item.image}
            alt={item.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <ImagePlaceholder label="Product image" className="h-full w-full" />
        )}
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
        <p className="mt-1 text-xs text-muted">SKU: {item.sku}</p>

        <div className="mt-auto flex gap-2 pt-5">
          <NextLink
            href={item.href}
            aria-label={`View ${item.name}`}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-brand hover:text-brand"
          >
            <Eye className="size-4" aria-hidden />
          </NextLink>
          <AddToQuoteButton item={item} size="sm" className="flex-1 gap-1.5 px-2" />
        </div>
      </div>
    </article>
  );
}
