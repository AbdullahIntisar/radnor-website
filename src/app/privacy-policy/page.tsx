import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Radnor General Trading handles information submitted through this website.",
};

// PLACEHOLDER policy text. Have the client review it before launch.
const sections = [
  {
    title: "Information we collect",
    body: "When you send an enquiry or quotation request, we collect the details you enter, such as your name, company, email address, phone number, country and the products and quantities you are interested in.",
  },
  {
    title: "How we use it",
    body: "We use this information only to respond to your enquiry, prepare quotations and communicate with you about your order. We do not sell or rent your information to anyone.",
  },
  {
    title: "How it is stored",
    body: "Enquiries are delivered to our business email. Your quotation list is stored only in your own browser until you submit it or clear it.",
  },
  {
    title: "Analytics",
    body: "We may use basic, privacy-friendly analytics to understand how visitors use the website. This does not identify you personally.",
  },
  {
    title: "Your choices",
    body: `You can ask us to update or delete the information you have sent us at any time by emailing ${siteConfig.contact.email}.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="Privacy Policy"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />
      <Container className="max-w-3xl py-16">
        <div className="space-y-10">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-lg font-semibold text-ink">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
            </section>
          ))}
        </div>
      </Container>
    </main>
  );
}
