// import NextLink from "next/link";
// import NextImage from "next/image";
// import { Eye, Plus } from "lucide-react";
// import { Button } from "@/components/common/Button";
// import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
// import { getCategoryById, getProductHref } from "@/lib/products";
// import type { Product } from "@/types/product";

// export function ProductCard({ product }: { product: Product }) {
//   const href = getProductHref(product);
//   const category = getCategoryById(product.categoryId);
//   const image = product.images[0];

//   return (
//     <article className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:border-brand/30 hover:shadow-lg">
//       <NextLink
//         href={href}
//         className="relative block aspect-square overflow-hidden bg-surface"
//       >
//         {image ? (
//           <NextImage
//             src={image}
//             alt={product.name}
//             fill
//             sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
//             className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
//           />
//         ) : (
//           <ImagePlaceholder label="Product image" className="h-full w-full" />
//         )}
//       </NextLink>

//       <div className="flex flex-1 flex-col p-5">
//         {category && (
//           <p className="text-xs font-semibold uppercase tracking-wider text-gold-text">
//             {category.name}
//           </p>
//         )}
//         <h3 className="mt-1.5 font-semibold leading-snug text-ink">
//           <NextLink href={href} className="transition-colors hover:text-brand">
//             {product.name}
//           </NextLink>
//         </h3>
//         <p className="mt-1 text-xs text-muted">SKU: {product.sku}</p>

//         <div className="mt-auto flex gap-2 pt-5">
//           <NextLink
//             href={href}
//             aria-label={`View ${product.name}`}
//             className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-brand hover:text-brand"
//           >
//             <Eye className="size-4" aria-hidden />
//           </NextLink>
//           {/* Wired to the quote cart in Phase 4 */}
//           <Button size="sm" className="flex-1 gap-1.5 whitespace-nowrap px-2">
//             <Plus className="size-4" aria-hidden />
//             Add to Quote
//           </Button>
//         </div>
//       </div>
//     </article>
//   );
// }
import NextLink from "next/link";
import NextImage from "next/image";
import { Eye, Plus } from "lucide-react";
import { Button } from "@/components/common/Button";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import type { ProductListItem } from "@/types/product";

export function ProductCard({ item }: { item: ProductListItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:border-brand/30 hover:shadow-lg">
      <NextLink
        href={item.href}
        className="relative block aspect-square overflow-hidden bg-surface"
      >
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
          <NextLink
            href={item.href}
            className="transition-colors hover:text-brand"
          >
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
          {/* Wired to the quote cart in Phase 4 */}
          <Button size="sm" className="flex-1 gap-1.5 whitespace-nowrap px-2">
            <Plus className="size-4" aria-hidden />
            Add to Quote
          </Button>
        </div>
      </div>
    </article>
  );
}
