import type { Metadata } from "next";
import { ClipboardList } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";

export const metadata: Metadata = {
  title: "Quote List",
  description: "Review the products you have selected and request a quotation.",
};

// Placeholder: the real quote cart is built in Phase 4.
export default function QuotePage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="Your Quote List"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Quote List" }]}
      />
      <Container className="py-16">
        <EmptyState
          icon={ClipboardList}
          title="Your quote list is empty"
          text="Browse the catalogue and press “Add to Quote” on the products you need. You can set quantities here before sending your request."
          action={<ButtonLink href="/products">Browse Products</ButtonLink>}
        />
      </Container>
    </main>
  );
}
