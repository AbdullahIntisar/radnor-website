import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { homeContent } from "@/data/home";

export function ManufacturingSection() {
  const { eyebrow, title, text, steps } = homeContent.manufacturing;

  return (
    <section className="bg-navy py-20 text-white lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          text={text}
          tone="light"
        />
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="relative border-t border-white/15 pt-6"
            >
              <span
                className="absolute -top-px left-0 h-0.5 w-12 bg-gold"
                aria-hidden
              />
              <span className="font-display text-3xl font-bold text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
