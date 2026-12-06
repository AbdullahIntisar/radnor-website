/**
 * ImageKit settings. Product JSON stores image *paths* (e.g. "/radnor/products/surgical-instruments/PRD-001.webp");
 * the endpoint is added here, so switching image providers later only touches this file and ProductImage.
 */

export const IMAGEKIT_URL_ENDPOINT = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT?.replace(/\/+$/, "") ?? "";

export const PRODUCT_PLACEHOLDER = "/products/placeholders/product-placeholder.webp";

/** Default ImageKit transformation: good quality for fine instrument detail; format is chosen automatically. */
export const DEFAULT_TRANSFORMATION = [{ quality: 85 }];

export function isImageKitConfigured(): boolean {
  return IMAGEKIT_URL_ENDPOINT.startsWith("https://");
}

/** Descriptive alt text, e.g. "Mayo Scissors, Straight — RADNOR product SMP-001". */
export function productAlt(name: string, sku?: string, index = 0): string {
  const base = sku ? `${name} — RADNOR product ${sku}` : name;
  return index > 0 ? `${base}, image ${index + 1}` : base;
}
