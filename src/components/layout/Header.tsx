import NextLink from "next/link";
import { ChevronDown, ClipboardList } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { siteConfig } from "@/data/site";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm font-semibold text-ink">
            {siteConfig.nav.map((item) =>
              item.href === "/products" ? (
                <li key={item.href} className="group relative">
                  <NextLink
                    href={item.href}
                    className="inline-flex items-center gap-1 py-7 transition-colors hover:text-brand"
                  >
                    {item.label}
                    <ChevronDown
                      className="size-4 transition-transform group-hover:rotate-180"
                      aria-hidden
                    />
                  </NextLink>

                  {/* Products dropdown: opens on hover or keyboard focus */}
                  <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 rounded-md border border-line bg-white p-2 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul>
                      {siteConfig.productCategories.map((cat) => (
                        <li key={cat.href}>
                          <NextLink
                            href={cat.href}
                            className="block rounded px-3 py-2 font-medium text-ink transition-colors hover:bg-surface hover:text-brand"
                          >
                            {cat.label}
                          </NextLink>
                        </li>
                      ))}
                      <li className="mt-1 border-t border-line pt-1">
                        <NextLink
                          href="/products"
                          className="block rounded px-3 py-2 text-brand transition-colors hover:bg-surface"
                        >
                          View all products →
                        </NextLink>
                      </li>
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <NextLink
                    href={item.href}
                    className="py-7 transition-colors hover:text-brand"
                  >
                    {item.label}
                  </NextLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        {/* Right side: quote list, CTA, mobile menu */}
        <div className="flex items-center gap-2">
          <NextLink
            href="/quote"
            aria-label="Quotation list"
            className="relative inline-flex size-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface hover:text-brand"
          >
            <ClipboardList className="size-5" aria-hidden />
            {/* Count is static for now; wired to the quote cart in Phase 4 */}
            <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-gold text-[0.6rem] font-bold text-navy">
              0
            </span>
          </NextLink>
          <ButtonLink href="/quote" size="sm" className="hidden sm:inline-flex">
            Get a Quote
          </ButtonLink>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
