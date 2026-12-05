import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Radnor General Trading by email, phone or WhatsApp for product enquiries and quotations.",
};

export default function ContactPage() {
  const { email, phone, address } = siteConfig.contact;

  const details = [
    { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    {
      icon: Phone,
      label: "Phone",
      value: phone,
      href: `tel:${phone.replace(/\s/g, "")}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with our sales team",
      href: whatsappUrl(),
    },
    { icon: MapPin, label: "Address", value: address },
  ];

  return (
    <main className="flex-1">
      <PageHeader
        title="Contact Us"
        text="Send us your requirements or questions. For product quotations, you can also add items to your quote list."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
        <div className="lg:col-span-5">
          <h2 className="text-xl font-semibold text-ink">Get in touch</h2>
          <p className="mt-3 leading-relaxed text-muted">
            We usually reply within one business day. For the fastest answer,
            message us on WhatsApp.
          </p>

          <ul className="mt-8 divide-y divide-line border-y border-line">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4 py-5">
                <Icon
                  className="mt-0.5 size-5 shrink-0 text-brand"
                  aria-hidden
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-text">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="mt-1 block font-semibold text-ink transition-colors hover:text-brand"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 font-semibold text-ink">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-line p-6 sm:p-8 lg:col-span-7">
          <h2 className="text-xl font-semibold text-ink">Send us a message</h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </Container>
    </main>
  );
}
