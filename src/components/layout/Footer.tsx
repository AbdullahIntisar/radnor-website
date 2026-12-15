import NextLink from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { siteConfig } from "@/data/site";
import { policies } from "@/data/policies";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const { email, phone, whatsapp, address } = siteConfig.contact;
  const year = await getCopyrightYear();

  return (
    <footer className="mt-auto bg-navy text-sm text-white/70">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4">
          <Logo variant="slogan" className="h-20" />
          <p className="max-w-xs leading-relaxed">{siteConfig.description}</p>
        </div>

        {/* Quick links */}
        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Company
          </h2>
          <ul className="space-y-2.5">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <NextLink href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </NextLink>
              </li>
            ))}
            <li>
              <NextLink href="/quote" className="transition-colors hover:text-white">
                Request a Quote
              </NextLink>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Products
          </h2>
          <ul className="space-y-2.5">
            {siteConfig.featuredCategories.map((cat) => (
              <li key={cat.href}>
                <NextLink href={cat.href} className="transition-colors hover:text-white">
                  {cat.label}
                </NextLink>
              </li>
            ))}
            <li>
              <NextLink href="/products" className="font-semibold text-gold transition-colors hover:text-white">
                All {siteConfig.productCategories.length} categories →
              </NextLink>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Contact
          </h2>
          <ul className="space-y-3">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              {address}
            </li>
            {phone && (
              <li>
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="flex gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                  {phone}
                </a>
              </li>
            )}
            <li>
              <a
                href={`https://wa.me/${whatsapp}`}
                aria-label="Chat with us on WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-2.5 transition-colors hover:text-white"
              >
                <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-gold" />
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${email}`}
                className="flex gap-2.5 transition-colors hover:text-white"
              >
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                {email}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {policies.map((p) => (
              <li key={p.slug}>
                <NextLink href={`/${p.slug}`} className="transition-colors hover:text-white">
                  {p.title}
                </NextLink>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
