"use client";

import { useState } from "react";
import { ProductImage } from "@/components/media/ProductImage";
import { productAlt } from "@/lib/imagekit";
import { cn } from "@/lib/utils";

type ProductGalleryProps = {
  images: string[];
  name: string;
  sku: string;
};

/** Main product image with clickable thumbnails when there is more than one. */
export function ProductGallery({ images, name, sku }: ProductGalleryProps) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-lg border border-line bg-surface">
        <ProductImage
          src={images[active]}
          alt={productAlt(name, sku, active)}
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="p-8"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              aria-pressed={i === active}
              className={cn(
                "relative aspect-square overflow-hidden rounded-md border bg-surface transition",
                i === active ? "border-brand ring-2 ring-brand/20" : "border-line hover:border-brand/50",
              )}
            >
              <ProductImage src={src} alt="" sizes="96px" className="p-2" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
