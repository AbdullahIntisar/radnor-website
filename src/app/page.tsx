import { ButtonLink, Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";

export default function HomePage() {
  return (
    <main className="flex-1">
      <section className="bg-surface py-20">
        <Container className="flex flex-col items-center gap-6 text-center">
          <p className="font-display text-5xl font-bold tracking-wide text-brand">
            RADNOR
          </p>
          <p className="text-sm font-semibold tracking-[0.3em] text-gold-text">
            GENERAL TRADING
          </p>
          <p dir="rtl" lang="ar" className="font-arabic text-3xl text-brand">
            رادنور للتجارة العامة
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/products">Explore Products</ButtonLink>
            <ButtonLink href="/quote" variant="outline">
              Request a Quote
            </ButtonLink>
            <Button variant="accent" size="sm">
              Add to Quote
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-navy py-16">
        <Container className="flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/contact" variant="accent" size="lg">
            Contact Us
          </ButtonLink>
          <ButtonLink href="/about" variant="outline-light" size="lg">
            About Radnor
          </ButtonLink>
        </Container>
      </section>
    </main>
  );
}
