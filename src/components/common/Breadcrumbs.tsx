import NextLink from "next/link";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        {items.map((item, i) => (
          <li
            key={`${item.label}-${i}`}
            className="inline-flex items-center gap-1.5"
          >
            {i > 0 && (
              <ChevronRight className="size-3.5 text-muted/60" aria-hidden />
            )}
            {item.href ? (
              <NextLink
                href={item.href}
                className="transition-colors hover:text-brand"
              >
                {item.label}
              </NextLink>
            ) : (
              <span aria-current="page" className="text-ink">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
