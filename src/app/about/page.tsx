import type { Metadata } from "next";
import { ManufacturingProcess } from "@/components/about/ManufacturingProcess";
import { FileCheck2 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CTASection } from "@/components/home/CTASection";
import { aboutContent } from "@/data/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Radnor General Trading LLC is a UAE-based trading house supplying surgical instruments to distributors, hospitals and healthcare professionals across the Middle East and worldwide.",
};

export default function AboutPage() {
  const { intro, mission, vision, facts, capabilities, certifications } = aboutContent;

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
            <SectionHeading eyebrow={intro.eyebrow} title={intro.title} align="left" />
            <div className="mt-6 space-y-4 leading-relaxed text-muted">
              {intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="divide-y divide-line rounded-lg border border-line bg-surface p-8">
            <div className="pb-6">
              <h3 className="text-lg font-semibold text-ink">Our Mission</h3>
              <p className="mt-2 leading-relaxed text-muted">{mission}</p>
            </div>
            <div className="pt-6">
              <h3 className="text-lg font-semibold text-ink">Our Vision</h3>
              <p className="mt-2 leading-relaxed text-muted">{vision}</p>
            </div>
          </div>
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
                <dd className="mt-2 text-lg font-semibold text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Capabilities */}
      <section className="py-16 lg:py-20">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={capabilities.eyebrow} title={capabilities.title} align="left" />
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {capabilities.items.map((item) => (
              <div key={item.title} className="border-t border-line py-6">
                <dt className="font-semibold text-ink">{item.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Manufacturing process */}
      <ManufacturingProcess />

      {/* Certifications */}
      <section className="bg-surface py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow={certifications.eyebrow}
            title={certifications.title}
            text={certifications.text}
            align="left"
          />
          {certifications.items.length > 0 && (
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {certifications.items.map((cert) => (
                <li
                  key={cert.title}
                  className="flex items-center gap-3 rounded-md border border-line bg-white p-4"
                >
                  <FileCheck2 className="size-5 shrink-0 text-brand" aria-hidden />
                  {cert.url ? (
                    <a href={cert.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:text-brand">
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
