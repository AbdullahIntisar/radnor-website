import NextLink from "next/link";
import { ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { countProductsInCategory, getCategoryHref } from "@/lib/products";
import type { Category } from "@/types/product";

export function CategoryCard({ category }: { category: Category }) {
  const count = countProductsInCategory(category.id);

  return (
    <NextLink
      href={getCategoryHref(category)}
      className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg"
    >
      {/* Swap for next/image once category photos are supplied */}
      <ImagePlaceholder label={category.name} className="aspect-[4/3]" />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold text-ink transition-colors group-hover:text-brand">
          {category.name}
        </h3>
        {category.description && (
          <p className="mt-2 line-clamp-2 text-sm text-muted">
            {category.description}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between pt-4 text-sm">
          <span className="text-muted">
            {count} {count === 1 ? "product" : "products"}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-brand">
            Browse
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </span>
        </div>
      </div>
    </NextLink>
  );
}
