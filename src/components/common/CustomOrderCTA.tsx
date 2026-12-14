import Image from "next/image";
import { PenLine } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";

const options = [
  {
    title: "Patterns & sizes",
    text: "Special lengths, jaws, tips and serrations to your drawing.",
  },
  {
    title: "Finishes",
    text: "Satin, mirror or black finish, with or without T.C. inserts.",
  },
  {
    title: "Your marking",
    text: "Your logo and item codes laser-etched on each instrument.",
  },
  {
    title: "Private label",
    text: "Your packaging and labels, ready for distribution.",
  },
];

/** Custom / OEM order band at the bottom of product pages. */
export function CustomOrderCTA() {
  return (
    <section className="border-t border-line bg-surface py-16 lg:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative overflow-hidden rounded-lg border border-line bg-white">
          <Image
            src="/images/hero-instruments.webp"
            alt="RADNOR surgical instruments"
            width={915}
            height={738}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full"
          />
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-text">
            Custom &amp; OEM orders
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Made to your specification
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            Can&apos;t find the exact instrument? Send us a drawing, a photo or
            a sample and we&apos;ll quote price and lead time, with a
            pre-production sample for your approval.
          </p>

          <dl className="mt-8 grid gap-x-10 sm:grid-cols-2">
            {options.map((o) => (
              <div key={o.title} className="border-t border-line py-4">
                <dt className="font-semibold text-ink">{o.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">
                  {o.text}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/contact#contact-form">
              <PenLine className="size-4" aria-hidden />
              Share your design
            </ButtonLink>
            <a
              href={whatsappUrl(
                "Hello Radnor, I would like to discuss a custom instrument.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-[#25D366]/50 bg-white px-5 text-sm font-semibold text-[#128C7E] transition-colors hover:bg-[#25D366]/10"
            >
              <WhatsAppIcon className="size-4" />
              Discuss on WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
