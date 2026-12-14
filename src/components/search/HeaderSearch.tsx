"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Loader2, Search, X } from "lucide-react";
import { ProductImage } from "@/components/media/ProductImage";
import { cn } from "@/lib/utils";
import type { SearchRow } from "@/app/api/search-index/route";
import { loadSearchIndex, searchProducts } from "./search";

type SearchBoxProps = {
  /** Focus the input when it appears (mobile panel). */
  autoFocus?: boolean;
  /** Called after the visitor picks a result or submits, e.g. to close the mobile panel. */
  onDone?: () => void;
  /** Called on a click outside the box (desktop: collapse back to the icon). */
  onDismiss?: () => void;
  className?: string;
  panelClassName?: string;
};

/** Search input with live product suggestions (image, name, matching code, category). */
function SearchBox({ autoFocus, onDone, onDismiss, className, panelClassName }: SearchBoxProps) {
  const router = useRouter();
  const listId = useId();
  const boxRef = useRef<HTMLDivElement>(null);
  const [rows, setRows] = useState<SearchRow[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const hits = rows ? searchProducts(rows, query) : [];
  const trimmed = query.trim();
  const showPanel = open && trimmed.length >= 2;

  const ensureIndex = () => {
    if (rows || loading) return;
    setLoading(true);
    loadSearchIndex()
      .then(setRows)
      .catch(() => setRows(null))
      .finally(() => setLoading(false));
  };

  // Close when clicking outside the search box.
  useEffect(() => {
    if (!open && !onDismiss) return;
    const onPointer = (e: PointerEvent) => {
      if (boxRef.current?.contains(e.target as Node)) return;
      setOpen(false);
      onDismiss?.();
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open, onDismiss]);

  const finish = () => {
    setOpen(false);
    setQuery("");
    setActive(-1);
    onDone?.();
  };

  const showAll = () => {
    if (!trimmed) return;
    router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    finish();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(i + 1, hits.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const hit = hits[active];
      if (hit) {
        router.push(hit.href);
        finish();
      } else {
        showAll();
      }
    } else if (e.key === "Escape") {
      setOpen(false);
      onDone?.();
    }
  };

  return (
    <div ref={boxRef} className={cn("relative", className)}>
      <div role="search" className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
        <input
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          spellCheck={false}
          role="combobox"
          aria-label="Search products by name, category or item code"
          aria-expanded={showPanel}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          autoFocus={autoFocus}
          value={query}
          placeholder="Search name or code"
          onFocus={() => {
            ensureIndex();
            setOpen(true);
          }}
          onChange={(e) => {
            ensureIndex();
            setQuery(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onKeyDown={onKeyDown}
          className="h-10 w-full rounded-full border border-line bg-surface pl-9 pr-9 text-sm outline-none transition placeholder:text-muted focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15"
        />
        {loading && trimmed.length >= 2 ? (
          <Loader2 className="absolute right-3 top-1/2 size-4 -translate-y-1/2 animate-spin text-muted" aria-hidden />
        ) : (
          query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                setActive(-1);
              }}
              className="absolute right-2 top-1/2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-line/60 hover:text-ink"
            >
              <X className="size-3.5" aria-hidden />
            </button>
          )
        )}
      </div>

      {showPanel && (
        <div
          className={cn(
            "absolute top-full z-50 mt-2 overflow-hidden rounded-lg border border-line bg-white shadow-xl",
            panelClassName,
          )}
        >
          {rows && hits.length === 0 && (
            <p className="px-4 py-5 text-sm text-muted">
              No products match “{trimmed}”. Try another name or an item code such as R06-101.
            </p>
          )}
          {!rows && !loading && (
            <p className="px-4 py-5 text-sm text-muted">Search is unavailable right now. Please try again.</p>
          )}
          {hits.length > 0 && (
            <ul id={listId} role="listbox" aria-label="Product suggestions" className="max-h-[60vh] overflow-y-auto py-1">
              {hits.map((hit, index) => (
                <li key={hit.href} id={`${listId}-${index}`} role="option" aria-selected={index === active}>
                  <NextLink
                    href={hit.href}
                    onClick={finish}
                    onMouseEnter={() => setActive(index)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 transition-colors",
                      index === active ? "bg-surface" : "hover:bg-surface",
                    )}
                  >
                    <span className="relative size-12 shrink-0 overflow-hidden rounded border border-line bg-white">
                      <ProductImage src={hit.image || undefined} alt="" sizes="48px" className="p-1" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-ink">{hit.name}</span>
                      <span className="block truncate text-xs text-muted">
                        {hit.code ? (
                          <span className="font-semibold text-brand">{hit.code}</span>
                        ) : hit.codeCount > 1 ? (
                          `${hit.codeCount} item codes`
                        ) : null}
                        {(hit.code || hit.codeCount > 1) && " · "}
                        {hit.category}
                      </span>
                    </span>
                  </NextLink>
                </li>
              ))}
            </ul>
          )}
          {rows && hits.length > 0 && (
            <button
              type="button"
              onClick={showAll}
              className="block w-full border-t border-line px-4 py-2.5 text-left text-sm font-semibold text-brand hover:bg-surface"
            >
              See all results for “{trimmed}” →
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Desktop: a search icon beside the quote icon. Clicking it opens a search field in place
 * (it takes room in the header row, it does not cover the menu); a click outside closes it.
 */
export function HeaderSearch() {
  const [expanded, setExpanded] = useState(false);
  const collapse = useCallback(() => setExpanded(false), []);

  return (
    <div
      className={cn(
        "hidden transition-[width] duration-200 ease-out lg:block",
        expanded ? "w-52 xl:w-72" : "w-11",
      )}
    >
      {expanded ? (
        <SearchBox autoFocus onDone={collapse} onDismiss={collapse} panelClassName="right-0 w-[26rem]" />
      ) : (
        <button
          type="button"
          aria-label="Search products"
          onClick={() => setExpanded(true)}
          className="inline-flex size-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface hover:text-brand"
        >
          <Search className="size-5" aria-hidden />
        </button>
      )}
    </div>
  );
}

/** Mobile/tablet: search icon that opens a full-width search row under the header. */
export function MobileSearch() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close search" : "Search products"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex size-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface"
      >
        {open ? <X className="size-5" aria-hidden /> : <Search className="size-5" aria-hidden />}
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full border-y border-line bg-white px-4 py-3 shadow-md">
          <SearchBox autoFocus onDone={() => setOpen(false)} panelClassName="inset-x-0" />
        </div>
      )}
    </div>
  );
}
