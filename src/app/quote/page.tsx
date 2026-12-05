import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { QuoteCart } from "@/components/quotation/QuoteCart";

export const metadata: Metadata = {
  title: "Quote List",
  description: "Review the products you have selected and request a quotation.",
  robots: { index: false },
};

export default function QuotePage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="Your Quote List"
        text="Check products and quantities, then send us your list. We reply with prices and lead times."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Quote List" }]}
      />
      <Container className="py-12 lg:py-16">
        <QuoteCart />
      </Container>
    </main>
  );
}
