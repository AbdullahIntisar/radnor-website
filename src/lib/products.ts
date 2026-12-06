import categoriesData from "@/data/categories.json";
import productsData from "@/data/products.json";
import type { Category, Product, ProductListItem } from "@/types/product";

const categories = categoriesData as Category[];
const products = (productsData as Product[]).filter((p) => p.status === "active");

/* ---------- Categories ---------- */

export function getCategories(): Category[] {
  return categories;
}

/** Categories marked `featured` in categories.json (falls back to the first ones). */
export function getFeaturedCategories(limit = 6): Category[] {
  const featured = categories.filter((c) => c.featured);
  return (featured.length > 0 ? featured : categories).slice(0, limit);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryHref(category: Category): string {
  return `/products/${category.slug}`;
}

/* ---------- Products ---------- */

export function getProducts(): Product[] {
  return products;
}

/** Active products only: inactive or unknown ids return undefined. */
export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.categoryId === categoryId);
}

export function getProductBySlug(categorySlug: string, productSlug: string): Product | undefined {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return undefined;
  return products.find((p) => p.categoryId === category.id && p.slug === productSlug);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter(
      (p) =>
        p.categoryId === product.categoryId &&
        p.id !== product.id &&
        (!product.subcategoryId || p.subcategoryId !== product.subcategoryId),
    )
    .slice(0, limit);
}

/** Other products in the same subcategory: shown as "Other sizes and versions". */
export function getSiblingProducts(product: Product, limit = 6): Product[] {
  if (!product.subcategoryId) return [];
  return products
    .filter((p) => p.subcategoryId === product.subcategoryId && p.id !== product.id)
    .slice(0, limit);
}

export function countProductsInCategory(categoryId: string): number {
  return products.filter((p) => p.categoryId === categoryId).length;
}

export function getProductHref(product: Product): string {
  const category = getCategoryById(product.categoryId);
  return `/products/${category?.slug ?? "all"}/${product.slug}`;
}

/** Converts a full product into the small shape cards and the browser need. */
export function toListItem(product: Product): ProductListItem {
  return {
    id: product.id,
    name: product.name,
    sku: product.sku,
    image: product.images[0],
    href: getProductHref(product),
    categoryId: product.categoryId,
    categoryName: getCategoryById(product.categoryId)?.name ?? "",
    subcategoryId: product.subcategoryId,
    codeCount: getItemCodes(product).length,
    codes: getItemCodes(product).map((v) => v.sku),
  };
}

/** Every orderable item code of a product (its variants, or the product itself). */
export function getItemCodes(product: Product): { sku: string; description?: string }[] {
  return product.variants && product.variants.length > 0
    ? product.variants
    : [{ sku: product.sku, description: undefined }];
}

/**
 * Resolves a quote list id to a real catalogue line. Quote ids are item codes:
 * a variant's sku, or the product id for products without variants.
 */
export function getQuoteLine(id: string): { name: string; sku: string } | undefined {
  for (const product of products) {
    if (product.variants && product.variants.length > 0) {
      const variant = product.variants.find((v) => v.sku === id);
      if (variant) {
        return {
          name: variant.description ? `${product.name}, ${variant.description}` : product.name,
          sku: variant.sku,
        };
      }
    } else if (product.id === id) {
      return { name: product.name, sku: product.sku };
    }
  }
  return undefined;
}
