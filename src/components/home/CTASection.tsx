import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { DIAMOND, SQUARE } from "@/components/layout/logo-paths";
import { homeContent } from "@/data/home";
import { siteConfig } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function CTASection() {
  const { title, text } = homeContent.cta;

  return (
    <section className="py-20 lg:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-[linear-gradient(120deg,#0F1B33_0%,#172e6e_45%,#1F3F94_100%)] px-6 py-14 text-white sm:px-12 lg:py-16">
          {/* Logo emblem as a large watermark */}
          <svg
            viewBox="16 16 152 152"
            aria-hidden
            className="pointer-events-none absolute -right-16 top-1/2 size-[26rem] -translate-y-1/2 opacity-[0.08] lg:right-4"
          >
            <path d={SQUARE} fill="#FFFFFF" />
            <path d={DIAMOND} fill="#D4A72C" />
          </svg>
          {/* Thin gold line on top */}
          <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold via-gold/60 to-transparent" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">World-focused. Emirates-based.</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
              <p className="mt-4 leading-relaxed text-white/75">{text}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <ButtonLink href="/quote" variant="accent" size="lg" className="justify-center">
                Request a Quote
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <a
                href={whatsappUrl("Hello Radnor, I would like a quotation.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[#25D366] px-8 font-semibold text-white shadow-lg shadow-black/20 transition-colors hover:bg-[#1ebe5b]"
              >
                <WhatsAppIcon className="size-5" />
                WhatsApp Us
              </a>
              <p className="text-center text-xs text-white/60 lg:mt-1">{siteConfig.contact.whatsappDisplay}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
