import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import Image from "next/image";
import { homeContent } from "@/data/home";

export function HeroSection() {
  const { eyebrow, title, text, highlights } = homeContent.hero;

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* Soft brand-blue glow behind the content */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full bg-brand/40 blur-3xl"
      />

      {/* On desktop the hero fills the first screen under the header (36px bar + 80px header). */}
      <Container className="relative grid items-center gap-10 py-12 lg:min-h-[calc(100svh-7.25rem)] lg:grid-cols-2 lg:gap-12 lg:py-10">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {eyebrow}
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{text}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/products" variant="accent" size="lg">
              Explore Products
            </ButtonLink>
            <ButtonLink href="/quote" variant="outline-light" size="lg">
              Request a Quote
            </ButtonLink>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/80">
            {highlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4 text-gold" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:w-fit lg:justify-self-end">
          <div aria-hidden className="absolute -left-3 -top-3 size-16 border-l-2 border-t-2 border-gold" />
          <div aria-hidden className="absolute -bottom-3 -right-3 size-16 border-b-2 border-r-2 border-gold" />
          <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white">
            <Image
              src="/images/hero-instruments.webp"
              alt="RADNOR surgical instruments: scissors, forceps and needle holders"
              width={915}
              height={738}
              preload
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-auto w-full lg:max-h-[calc(100svh-12rem)] lg:w-auto"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
