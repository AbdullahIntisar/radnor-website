import type { Metadata } from "next";
import { ClipboardList, FileText, Mail, Package, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { QuoteRequestForm } from "@/components/quotation/QuoteRequestForm";
import { siteConfig } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Send your product list and quantities to RADNOR for a B2B quotation with prices, lead time and shipping terms.",
  robots: { index: false },
};

const overview = [
  { icon: ClipboardList, title: "Your list", text: "Products and quantities" },
  { icon: FileText, title: "Quotation", text: "Prices, lead time, shipping" },
  { icon: Package, title: "Samples", text: "Before you place your order" },
];

const nextSteps = [
  "Our sales team checks your list and quantities.",
  "You receive a quotation with prices, lead time and shipping terms.",
  "Samples can be sent before you place your order.",
];

export default function QuotePage() {
  const { email, phone } = siteConfig.contact;

  return (
    <main className="flex-1">
      <section className="border-b border-line bg-[#eef1f8]">
        <Container className="grid gap-8 py-10 lg:grid-cols-[1fr_22rem] lg:items-center lg:py-14">
          <div>
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Request a quote" }]} />
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold-text">Quotation</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-ink sm:text-5xl">Request a quote</h1>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              Review your list, set quantities and tell us where to deliver. We reply with prices, lead time and
              shipping terms.
            </p>
          </div>
          <ul className="space-y-2.5">
            {overview.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-center gap-3 rounded-lg border border-line bg-white px-4 py-3">
                <span className="flex size-9 items-center justify-center rounded-md bg-brand text-white">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">{title}</span>
                  <span className="block text-xs text-muted">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="grid gap-10 py-12 lg:grid-cols-[1fr_20rem] lg:gap-14 lg:py-16">
        <QuoteRequestForm />

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-lg border border-line bg-surface p-5">
            <h2 className="font-semibold text-ink">What happens next</h2>
            <ol className="mt-4 space-y-3.5">
              {nextSteps.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-lg border border-line p-5">
            <h2 className="font-semibold text-ink">Prefer to talk directly?</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-ink hover:text-brand">
                  <WhatsAppIcon className="size-4 text-[#128C7E]" />
                  Chat on WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} className="flex items-center gap-2.5 text-ink hover:text-brand">
                  <Mail className="size-4 text-brand" aria-hidden />
                  {email}
                </a>
              </li>
              {phone && (
                <li>
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-2.5 text-ink hover:text-brand">
                    <Phone className="size-4 text-brand" aria-hidden />
                    {phone}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </aside>
      </Container>
    </main>
  );
}
