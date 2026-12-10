import { PenLine } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const steps = [
  {
    title: "Send your drawing or sample",
    text: "A technical drawing, a photo or a physical sample, with quantity and packaging needs.",
  },
  {
    title: "Approve quotation and prototype",
    text: "We quote price and lead time, then make a sample for your approval.",
  },
  {
    title: "Production and worldwide shipping",
    text: "Forged, finished and inspected in Sialkot, shipped with full export documents.",
  },
];

/** "Need an instrument that isn't in our catalogue?" band, used on product pages. */
export function CustomOrderCTA() {
  return (
    <section className="bg-[#eef1f8] py-16 lg:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Need an instrument that isn&apos;t in our catalogue?
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed text-muted">
            Send us a drawing, a photo or a sample. We manufacture to your specification, in your size, finish and
            packaging, with your logo if you need it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">
              <PenLine className="size-4" aria-hidden />
              Send your drawing
            </ButtonLink>
            <a
              href={whatsappUrl("Hello Radnor, I would like to discuss a custom instrument.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-[#25D366]/50 bg-white px-5 text-sm font-semibold text-[#128C7E] transition-colors hover:bg-[#25D366]/10"
            >
              <WhatsAppIcon className="size-4" />
              Discuss on WhatsApp
            </a>
          </div>
        </div>

        <ol className="divide-y divide-line rounded-lg border border-line bg-white px-6">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4 py-5">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold text-ink">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
