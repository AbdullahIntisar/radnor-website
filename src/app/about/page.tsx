import type { Metadata } from "next";
import { FileCheck2 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CTASection } from "@/components/home/CTASection";
import { aboutContent } from "@/data/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Radnor General Trading is a Sialkot-based manufacturer and B2B supplier of surgical and medical instruments.",
};

export default function AboutPage() {
  const { intro, facts, capabilities, certifications } = aboutContent;

  return (
    <main className="flex-1">
      <PageHeader
        title="About Radnor"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Intro */}
      <section className="py-16 lg:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={intro.eyebrow}
              title={intro.title}
              align="left"
            />
            <div className="mt-6 space-y-4 leading-relaxed text-muted">
              {intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ImagePlaceholder
            label="Company / facility photo"
            className="aspect-[4/3] rounded-lg border border-line"
          />
        </Container>
      </section>

      {/* Key facts */}
      <section className="border-y border-line bg-surface">
        <Container>
          <dl className="grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {facts.map((fact) => (
              <div key={fact.label} className="px-0 py-8 lg:px-8 lg:first:pl-0">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-text">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-lg font-semibold text-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Capabilities */}
      <section className="py-16 lg:py-20">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow={capabilities.eyebrow}
              title={capabilities.title}
              align="left"
            />
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {capabilities.items.map((item) => (
              <div key={item.title} className="border-t border-line py-6">
                <dt className="font-semibold text-ink">{item.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">
                  {item.text}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Certifications */}
      <section className="bg-surface py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow={certifications.eyebrow}
            title={certifications.title}
            text={
              certifications.items.length === 0
                ? certifications.text
                : undefined
            }
            align="left"
          />
          {certifications.items.length > 0 && (
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.items.map((cert) => (
                <li
                  key={cert.title}
                  className="flex items-center gap-3 rounded-md border border-line bg-white p-4"
                >
                  <FileCheck2
                    className="size-5 shrink-0 text-brand"
                    aria-hidden
                  />
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ink hover:text-brand"
                    >
                      {cert.title}
                    </a>
                  ) : (
                    <span className="font-semibold text-ink">{cert.title}</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      <CTASection />
    </main>
  );
}
