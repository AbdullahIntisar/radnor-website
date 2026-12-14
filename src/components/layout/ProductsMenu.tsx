"use client";

import NextLink from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";

/**
 * Header "Products" link with the category mega menu. Opens on hover or keyboard focus,
 * and closes as soon as a category is picked (a pure-CSS hover menu stayed open after
 * client-side navigation because the pointer was still over it).
 */
export function ProductsMenu({ label, href }: { label: string; href: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => {
    setOpen(false);
    // Drop focus so keyboard focus-within does not reopen it.
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  };

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <NextLink
        href={href}
        onClick={close}
        aria-expanded={open}
        className="inline-flex items-center gap-1 py-7 transition-colors hover:text-brand"
      >
        {label}
        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden />
      </NextLink>

      <div
        className={cn(
          "absolute left-1/2 top-full w-[min(60rem,calc(100vw-4rem))] -translate-x-1/2 rounded-md border border-line bg-white p-5 shadow-lg transition",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <ul className="grid grid-cols-3 gap-x-6 gap-y-0.5">
          {siteConfig.productCategories.map((cat) => (
            <li key={cat.href}>
              <NextLink
                href={cat.href}
                onClick={close}
                className="block rounded px-3 py-1.5 font-medium text-ink transition-colors hover:bg-surface hover:text-brand"
              >
                {cat.label}
              </NextLink>
            </li>
          ))}
        </ul>
        <div className="mt-3 border-t border-line pt-3">
          <NextLink
            href="/products"
            onClick={close}
            className="inline-block rounded px-3 py-1.5 text-brand transition-colors hover:bg-surface"
          >
            View all products →
          </NextLink>
        </div>
      </div>
    </li>
  );
}
