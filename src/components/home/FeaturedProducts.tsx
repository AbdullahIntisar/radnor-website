import NextLink from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";
import { homeContent } from "@/data/home";
import { getFeaturedProducts, toListItem } from "@/lib/products";
export function FeaturedProducts() {
  const products = getFeaturedProducts(4);
  if (products.length === 0) return null;

  return (
    <section className="bg-surface py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading {...homeContent.featured} align="left" />
          <NextLink
            href="/products"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
          >
            View full catalogue
            <ArrowRight className="size-4" aria-hidden />
          </NextLink>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} item={toListItem(product)} />
          ))}
        </div>
      </Container>
    </section>
  );
}
