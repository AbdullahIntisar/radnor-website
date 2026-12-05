import { MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { homeContent } from "@/data/home";
import { siteConfig } from "@/data/site";

export function CTASection() {
  const { title, text } = homeContent.cta;

  return (
    <section className="py-20 lg:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-xl bg-brand px-6 py-14 text-center text-white sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-gold/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 leading-relaxed text-white/80">{text}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/quote" variant="accent" size="lg">
                Request a Quote
              </ButtonLink>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-md border border-white/70 px-8 font-semibold transition-colors hover:bg-white hover:text-brand"
              >
                <MessageCircle className="size-5" aria-hidden />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
