import { Container } from "@/components/common/Container";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { homeContent } from "@/data/home";

export function ManufacturingSection() {
  const { eyebrow, title, text, steps } = homeContent.manufacturing;

  return (
    <section className="bg-navy py-20 text-white lg:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              {eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          </div>
          <p className="leading-relaxed text-white/70 lg:justify-self-end lg:max-w-md">{text}</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <figure key={step.title}>
              {/* Replace with real workshop photos when supplied */}
              <ImagePlaceholder
                tone="dark"
                label={`${step.title} photo`}
                className="aspect-[4/5] rounded-md"
              />
              <figcaption className="mt-4">
                <p className="font-semibold">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/65">{step.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
