import NextLink from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { siteConfig } from "@/data/site";
import { Logo } from "./Logo";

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
          <Logo variant="light" />
          <p className="max-w-xs leading-relaxed">{siteConfig.description}</p>
          <p
            dir="rtl"
            lang="ar"
            className="text-left font-arabic text-lg text-gold"
          >
            رادنور للتجارة العامة
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Company
          </h2>
          <ul className="space-y-2.5">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <NextLink
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </NextLink>
              </li>
            ))}
            <li>
              <NextLink
                href="/quote"
                className="transition-colors hover:text-white"
              >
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
            {siteConfig.productCategories.map((cat) => (
              <li key={cat.href}>
                <NextLink
                  href={cat.href}
                  className="transition-colors hover:text-white"
                >
                  {cat.label}
                </NextLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Contact
          </h2>
          <ul className="space-y-3">
            <li className="flex gap-2.5">
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-gold"
                aria-hidden
              />
              {address}
            </li>
            <li>
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="flex gap-2.5 transition-colors hover:text-white"
              >
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-gold"
                  aria-hidden
                />
                {phone}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-2.5 transition-colors hover:text-white"
              >
                <MessageCircle
                  className="mt-0.5 size-4 shrink-0 text-gold"
                  aria-hidden
                />
                WhatsApp us
              </a>
            </li>
            <li>
              <a
                href={`mailto:${email}`}
                className="flex gap-2.5 transition-colors hover:text-white"
              >
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-gold"
                  aria-hidden
                />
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
          <NextLink
            href="/privacy-policy"
            className="transition-colors hover:text-white"
          >
            Privacy Policy
          </NextLink>
        </Container>
      </div>
    </footer>
  );
}
