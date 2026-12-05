"use client";

import NextImage from "next/image";
import { useState } from "react";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { cn } from "@/lib/utils";

/** Main product image with clickable thumbnails when there is more than one. */
export function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);

  if (images.length === 0) {
    return (
      <ImagePlaceholder
        label="Product image coming soon"
        className="aspect-square rounded-lg border border-line"
      />
    );
  }

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-lg border border-line bg-surface">
        <NextImage
          src={images[active]}
          alt={name}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-contain p-8"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              aria-pressed={i === active}
              className={cn(
                "relative aspect-square overflow-hidden rounded-md border bg-surface transition",
                i === active
                  ? "border-brand ring-2 ring-brand/20"
                  : "border-line hover:border-brand/50",
              )}
            >
              <NextImage
                src={src}
                alt=""
                fill
                sizes="96px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
