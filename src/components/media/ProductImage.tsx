"use client";

import NextImage from "next/image";
import { Image as IKImage } from "@imagekit/next";
import { useState } from "react";
import {
  DEFAULT_TRANSFORMATION,
  IMAGEKIT_URL_ENDPOINT,
  isImageKitConfigured,
  PRODUCT_PLACEHOLDER,
} from "@/lib/imagekit";
import { cn } from "@/lib/utils";

type ProductImageProps = {
  /** ImageKit path from product JSON, e.g. "/radnor/products/dental-instruments/PRD-003.webp". */
  src?: string;
  alt: string;
  /** Fill the parent box (parent must be `relative` with a fixed aspect ratio). Default true. */
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  /** Only for the main above-the-fold image (e.g. product detail). Everything else lazy-loads. */
  priority?: boolean;
  className?: string;
};

/**
 * Product image served from ImageKit, with a local placeholder when the path is
 * missing, ImageKit is not configured, or the image fails to load.
 */
export function ProductImage({
  src,
  alt,
  fill = true,
  width,
  height,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  className,
}: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const usable = Boolean(src) && isImageKitConfigured() && failedSrc !== src;
  const sizeProps = fill ? { fill: true as const } : { width: width ?? 600, height: height ?? 600 };
  const classes = cn("object-contain", className);

  if (!usable || !src) {
    return (
      <NextImage
        src={PRODUCT_PLACEHOLDER}
        alt={alt ? `${alt} (image coming soon)` : ""}
        sizes={sizes}
        preload={priority}
        loading={priority ? "eager" : "lazy"}
        className={classes}
        {...sizeProps}
      />
    );
  }

  return (
    <IKImage
      urlEndpoint={IMAGEKIT_URL_ENDPOINT}
      src={src}
      alt={alt}
      sizes={sizes}
      transformation={DEFAULT_TRANSFORMATION}
      preload={priority}
      loading={priority ? "eager" : "lazy"}
      onError={() => setFailedSrc(src)}
      className={classes}
      {...sizeProps}
    />
  );
}
