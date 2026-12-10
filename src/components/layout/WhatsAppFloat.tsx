import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";

/** Floating WhatsApp chat button, bottom right on every page. */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl("Hello Radnor, I would like to know more about your products.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with RADNOR on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 print:hidden sm:bottom-6 sm:right-6"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-md bg-navy px-3 py-2 text-sm font-semibold text-white opacity-0 shadow-lg transition group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
      <span className="relative flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform group-hover:scale-105">
        <span aria-hidden className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 motion-safe:animate-ping [animation-duration:2.5s]" />
        <WhatsAppIcon className="relative size-7" />
      </span>
    </a>
  );
}
