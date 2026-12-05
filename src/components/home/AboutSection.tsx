import { Check } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { SectionHeading } from "@/components/common/SectionHeading";
import { homeContent } from "@/data/home";

export function AboutSection() {
  const { eyebrow, title, paragraphs, points } = homeContent.about;

  return (
    <section className="py-20 lg:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <ImagePlaceholder
          label="Company / facility photo"
          className="aspect-[4/3] rounded-lg border border-line"
        />

        <div>
          <SectionHeading eyebrow={eyebrow} title={title} align="left" />
          <div className="mt-6 space-y-4 leading-relaxed text-muted">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 font-medium text-ink"
              >
                <span className="flex size-6 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <Check className="size-3.5" aria-hidden />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <ButtonLink href="/about" className="mt-8">
            More About Us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
