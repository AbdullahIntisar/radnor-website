import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { ProductBrowser } from "@/components/products/ProductBrowser";
import {
  getCategories,
  getCategoryBySlug,
  getProductsByCategory,
  toListItem,
} from "@/lib/products";

export function generateStaticParams() {
  return getCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[category]">): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: category.name,
    description:
      category.description ??
      `${category.name} available for B2B quotation from Radnor.`,
  };
}

export default async function CategoryPage({
  params,
}: PageProps<"/products/[category]">) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const items = getProductsByCategory(category.id).map(toListItem);

  return (
    <main className="flex-1">
      <PageHeader
        title={category.name}
        text={category.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: category.name },
        ]}
      />
      <Container className="py-12 lg:py-16">
        <ProductBrowser
          items={items}
          categories={getCategories()}
          lockedCategoryId={category.id}
        />
      </Container>
    </main>
  );
}
