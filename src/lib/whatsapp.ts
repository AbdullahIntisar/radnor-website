import { siteConfig } from "@/data/site";

/** Builds a WhatsApp click-to-chat link. The customer still presses Send themselves. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
