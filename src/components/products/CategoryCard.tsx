import NextLink from "next/link";
import { ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { ProductImage } from "@/components/media/ProductImage";
import { countProductsInCategory, getCategoryHref } from "@/lib/products";
import type { Category } from "@/types/product";

export function CategoryCard({ category }: { category: Category }) {
  const count = countProductsInCategory(category.id);

  return (
    <NextLink
      href={getCategoryHref(category)}
      className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg"
    >
      {category.image ? (
        <div className="relative aspect-[4/3] bg-white">
          <ProductImage
            src={category.image}
            alt={`${category.name} — RADNOR`}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <ImagePlaceholder label={category.name} className="aspect-[4/3]" />
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold text-ink transition-colors group-hover:text-brand">
          {category.name}
        </h3>
        {category.description && (
          <p className="mt-2 line-clamp-2 text-sm text-muted">{category.description}</p>
        )}
        <div className="mt-auto flex items-center justify-between pt-4 text-sm">
          <span className="text-muted">
            {count} {count === 1 ? "product" : "products"}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-brand">
            Browse
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </span>
        </div>
      </div>
    </NextLink>
  );
}
