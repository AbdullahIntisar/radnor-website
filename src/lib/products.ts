// import categoriesData from "@/data/categories.json";
// import productsData from "@/data/products.json";
// import type { Category, Product } from "@/types/product";

// const categories = categoriesData as Category[];
// const products = (productsData as Product[]).filter(
//   (p) => p.status === "active",
// );

// export function getCategories(): Category[] {
//   return categories;
// }

// export function getCategoryById(id: string): Category | undefined {
//   return categories.find((c) => c.id === id);
// }

// export function getCategoryBySlug(slug: string): Category | undefined {
//   return categories.find((c) => c.slug === slug);
// }

// export function getProducts(): Product[] {
//   return products;
// }

// export function getFeaturedProducts(limit = 4): Product[] {
//   return products.filter((p) => p.featured).slice(0, limit);
// }

// export function countProductsInCategory(categoryId: string): number {
//   return products.filter((p) => p.categoryId === categoryId).length;
// }

// export function getCategoryHref(category: Category): string {
//   return `/products/${category.slug}`;
// }

// export function getProductHref(product: Product): string {
//   const category = getCategoryById(product.categoryId);
//   return `/products/${category?.slug ?? "all"}/${product.slug}`;
// }

import categoriesData from "@/data/categories.json";
import productsData from "@/data/products.json";
import type { Category, Product, ProductListItem } from "@/types/product";

const categories = categoriesData as Category[];
const products = (productsData as Product[]).filter(
  (p) => p.status === "active",
);

/* ---------- Categories ---------- */

export function getCategories(): Category[] {
  return categories;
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

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.categoryId === categoryId);
}

export function getProductBySlug(
  categorySlug: string,
  productSlug: string,
): Product | undefined {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return undefined;
  return products.find(
    (p) => p.categoryId === category.id && p.slug === productSlug,
  );
}

export function getFeaturedProducts(limit = 4): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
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
  };
}
