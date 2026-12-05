import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { ProductBrowser } from "@/components/products/ProductBrowser";
import { getCategories, getProducts, toListItem } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Radnor's catalogue of surgical, dental, beauty and medical instruments, available for B2B and bulk quotation.",
};

export default function ProductsPage() {
  const items = getProducts().map(toListItem);

  return (
    <main className="flex-1">
      <PageHeader
        title="Product Catalogue"
        text="Browse our full range. Add products to your quote list and send us your quantities. We reply with pricing and lead times."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />
      <Container className="py-12 lg:py-16">
        <ProductBrowser items={items} categories={getCategories()} />
      </Container>
    </main>
  );
}
