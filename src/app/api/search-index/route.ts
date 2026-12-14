import { getCategoryById, getItemCodes, getProductHref, getProducts } from "@/lib/products";

/** One row per product: [name, href, image path, category name, item codes]. */
export type SearchRow = [name: string, href: string, image: string, category: string, codes: string[]];

/**
 * Compact search index for the header search. Built at deploy time from products.json
 * (no dynamic data), so it is served as a static, cacheable file.
 */
export function GET() {
  const rows: SearchRow[] = getProducts().map((product) => [
    product.name,
    getProductHref(product),
    product.images[0] ?? "",
    getCategoryById(product.categoryId)?.name ?? "",
    getItemCodes(product).map((code) => code.sku),
  ]);

  return Response.json(rows, {
    headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" },
  });
}
