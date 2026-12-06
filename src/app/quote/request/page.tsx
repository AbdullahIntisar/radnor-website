import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { QuoteRequestForm } from "@/components/quotation/QuoteRequestForm";

export const metadata: Metadata = {
  title: "Request a Quotation",
  description: "Send your product list and quantities to Radnor for a B2B quotation.",
  robots: { index: false },
};

export default function QuoteRequestPage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="Request a Quotation"
        text="Tell us who you are and we will reply with prices, lead times and shipping options for your list."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Quote List", href: "/quote" },
          { label: "Request" },
        ]}
      />
      <Container className="py-12 lg:py-16">
        <QuoteRequestForm />
      </Container>
    </main>
  );
}
