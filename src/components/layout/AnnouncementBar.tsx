import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { siteConfig } from "@/data/site";

/** Thin contact strip above the header. Hidden on small screens. */
export function AnnouncementBar() {
  const { email, phone, address } = siteConfig.contact;

  return (
    <div className="hidden bg-navy text-xs text-white/80 md:block">
      <Container className="flex h-9 items-center justify-between">
        <p>World-focused. Emirates-based. · Surgical instruments for B2B buyers</p>
        <div className="flex items-center gap-6">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 text-gold" aria-hidden />
            {address}
          </span>
          {phone && (
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="size-3.5 text-gold" aria-hidden />
              {phone}
            </a>
          )}
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Mail className="size-3.5 text-gold" aria-hidden />
            {email}
          </a>
        </div>
      </Container>
    </div>
  );
}
