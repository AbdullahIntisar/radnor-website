import NextLink from "next/link";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { QuoteButton } from "@/components/quotation/QuoteButton";
import { siteConfig } from "@/data/site";
import { Logo } from "./Logo";
import { HeaderSearch, MobileSearch } from "@/components/search/HeaderSearch";
import { MobileMenu } from "./MobileMenu";
import { ProductsMenu } from "./ProductsMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Logo priority className="h-12 sm:h-[3.75rem]" />

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-6 whitespace-nowrap text-sm font-semibold text-ink xl:gap-10">
            {siteConfig.nav.map((item) =>
              item.href === "/products" ? (
                <ProductsMenu key={item.href} label={item.label} href={item.href} />
              ) : (
                <li key={item.href}>
                  <NextLink href={item.href} className="py-7 transition-colors hover:text-brand">
                    {item.label}
                  </NextLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        {/* Right side: search, quote list, CTA, mobile menu */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <HeaderSearch />
          <MobileSearch />
          <QuoteButton />
          <ButtonLink href="/quote" size="sm" className="ml-1 hidden sm:inline-flex">
            Get a Quote
          </ButtonLink>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
