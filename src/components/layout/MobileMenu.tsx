"use client";

import NextLink from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { siteConfig } from "@/data/site";

/** Hamburger button and slide-down menu, shown below the lg breakpoint. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // While open: lock page scroll and close on Escape.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex size-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface"
      >
        {open ? (
          <X className="size-6" aria-hidden />
        ) : (
          <Menu className="size-6" aria-hidden />
        )}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line bg-white"
        >
          <Container className="py-6">
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <NextLink
                      href={item.href}
                      onClick={close}
                      className="block rounded-md px-3 py-3 text-base font-semibold text-ink transition-colors hover:bg-surface hover:text-brand"
                    >
                      {item.label}
                    </NextLink>
                  </li>
                ))}
              </ul>

              <p className="mt-6 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-text">
                Product Categories
              </p>
              <ul className="mt-2 space-y-1">
                {siteConfig.productCategories.map((cat) => (
                  <li key={cat.href}>
                    <NextLink
                      href={cat.href}
                      onClick={close}
                      className="block rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-surface hover:text-brand"
                    >
                      {cat.label}
                    </NextLink>
                  </li>
                ))}
              </ul>
            </nav>

            <ButtonLink href="/quote" onClick={close} className="mt-8 w-full">
              Get a Quote
            </ButtonLink>
          </Container>
        </div>
      )}
    </div>
  );
}
