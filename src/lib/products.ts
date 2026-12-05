import categoriesData from "@/data/categories.json";
import productsData from "@/data/products.json";
import type { Category, Product } from "@/types/product";

const categories = categoriesData as Category[];
const products = (productsData as Product[]).filter(
  (p) => p.status === "active",
);

export function getCategories(): Category[] {
  return categories;
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProducts(): Product[] {
  return products;
}

export function getFeaturedProducts(limit = 4): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function countProductsInCategory(categoryId: string): number {
  return products.filter((p) => p.categoryId === categoryId).length;
}

export function getCategoryHref(category: Category): string {
  return `/products/${category.slug}`;
}

export function getProductHref(product: Product): string {
  const category = getCategoryById(product.categoryId);
  return `/products/${category?.slug ?? "all"}/${product.slug}`;
}
