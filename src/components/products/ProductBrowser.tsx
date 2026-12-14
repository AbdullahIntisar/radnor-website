"use client";

import { Suspense, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PackageSearch, Search, X } from "lucide-react";
import { Button } from "@/components/common/Button";
import { EmptyState } from "@/components/common/EmptyState";
import { cn } from "@/lib/utils";
import type { Category, ProductListItem } from "@/types/product";
import { ProductCard } from "./ProductCard";

type ProductBrowserProps = {
  items: ProductListItem[];
  categories: Category[];
  /** Set on category pages: hides the category list and filters to this category. */
  lockedCategoryId?: string;
  pageSize?: number;
};

const ALL = "all";
const NO_PARAMS = new URLSearchParams();

/**
 * Search, category/subcategory filters and "show more" for the product grid.
 * The chosen category and subcategory live in the URL (?category=…&sub=…), so the header
 * "Products" link (plain /products) always opens on all products, while Back from a
 * product page returns to the same filter.
 */
export function ProductBrowser(props: ProductBrowserProps) {
  return (
    <Suspense fallback={<Browser {...props} params={NO_PARAMS} />}>
      <BrowserWithUrl {...props} />
    </Suspense>
  );
}

function BrowserWithUrl(props: ProductBrowserProps) {
  const params = useSearchParams();
  return <Browser {...props} params={params} />;
}

/** Builds the address for a filter combination, keeping any other query parameters. */
function filtersHref(pathname: string, params: URLSearchParams, category: string, sub: string): string {
  const next = new URLSearchParams(params.toString());
  next.delete("category");
  next.delete("sub");
  next.delete("q");
  if (category !== ALL) next.set("category", category);
  if (sub !== ALL) next.set("sub", sub);
  const search = next.toString();
  return search ? `${pathname}?${search}` : pathname;
}

function Browser({
  items,
  categories,
  lockedCategoryId,
  pageSize = 12,
  params,
}: ProductBrowserProps & { params: URLSearchParams | ReturnType<typeof useSearchParams> }) {
  // Filters are local state so a click updates the list instantly; the URL (?category=…&sub=…)
  // is synced afterwards. When the URL changes from outside (header link, Back), state follows it.
  const urlCategory = params.get("category") ?? ALL;
  const urlSub = params.get("sub") ?? ALL;
  const urlKey = `${urlCategory}|${urlSub}`;
  const [filters, setFilters] = useState({ category: urlCategory, sub: urlSub });
  const [prevUrlKey, setPrevUrlKey] = useState(urlKey);
  if (urlKey !== prevUrlKey) {
    setPrevUrlKey(urlKey);
    setFilters({ category: urlCategory, sub: urlSub });
  }

  const categoryId =
    lockedCategoryId ?? (categories.some((c) => c.id === filters.category) ? filters.category : ALL);
  const activeCategory = categories.find((c) => c.id === categoryId);
  const subcategoryId = activeCategory?.subcategories.some((s) => s.id === filters.sub) ? filters.sub : ALL;

  const router = useRouter();
  const pathname = usePathname();
  const applyFilters = (category: string, sub: string) => {
    setFilters({ category, sub }); // instant
    // Then record it in the address (router navigation, so the header "Products" link and Back work).
    router.replace(filtersHref(pathname, new URLSearchParams(params.toString()), category, sub), { scroll: false });
  };

  // ?q= comes from the header search ("See all results"). A new ?q replaces what was typed here.
  const urlQuery = params.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  const [seenUrlQuery, setSeenUrlQuery] = useState(urlQuery);
  if (urlQuery !== seenUrlQuery) {
    setSeenUrlQuery(urlQuery);
    setQuery(urlQuery);
  }
  // "Show more" count belongs to one filter combination; any filter change starts at page one.
  const filterKey = `${categoryId}|${subcategoryId}|${query}`;
  const [page, setPage] = useState({ key: filterKey, visible: pageSize });
  const visible = page.key === filterKey ? page.visible : pageSize;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (categoryId !== ALL && item.categoryId !== categoryId) return false;
      if (subcategoryId !== ALL && item.subcategoryId !== subcategoryId) return false;
      if (!q) return true;
      return item.name.toLowerCase().includes(q) || item.codes.some((code) => code.toLowerCase().includes(q));
    });
  }, [items, query, categoryId, subcategoryId]);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of items) map.set(item.categoryId, (map.get(item.categoryId) ?? 0) + 1);
    return map;
  }, [items]);
  const countFor = (id: string) => (id === ALL ? items.length : (counts.get(id) ?? 0));

  const changeCategory = (id: string) => applyFilters(id, ALL);
  const changeSubcategory = (id: string) => applyFilters(lockedCategoryId ? ALL : categoryId, id);
  const changeQuery = (value: string) => setQuery(value);
  const clearAll = () => {
    setQuery("");
    applyFilters(ALL, ALL);
  };
  const showMore = () => setPage({ key: filterKey, visible: visible + pageSize });

  const hasFilters = query !== "" || subcategoryId !== ALL || (!lockedCategoryId && categoryId !== ALL);
  const shown = filtered.slice(0, visible);

  // Only offer subcategories that actually contain products.
  const subcategories = useMemo(
    () =>
      activeCategory?.subcategories.filter((sub) =>
        items.some((i) => i.categoryId === activeCategory.id && i.subcategoryId === sub.id),
      ) ?? [],
    [activeCategory, items],
  );

  return (
    <div className={cn("grid gap-8", !lockedCategoryId && "lg:grid-cols-[15rem_1fr]")}>
      {/* Category list (desktop sidebar) */}
      {!lockedCategoryId && (
        <aside className="hidden lg:block">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-text">
            Categories
          </h2>
          <ul className="space-y-1">
            {[{ id: ALL, name: "All products" }, ...categories].map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => changeCategory(cat.id)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-md px-3 py-1.5 text-left text-sm transition-colors",
                    categoryId === cat.id
                      ? "bg-brand font-semibold text-white"
                      : "text-ink hover:bg-surface hover:text-brand",
                  )}
                >
                  {cat.name}
                  <span className={cn("text-xs", categoryId === cat.id ? "text-white/70" : "text-muted")}>
                    {countFor(cat.id)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      )}

      <div className="min-w-0">
        {/* Toolbar: search + mobile category select */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => changeQuery(e.target.value)}
              placeholder="Search by product name or SKU"
              className="h-11 w-full rounded-md border border-line bg-white pl-10 pr-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15"
            />
          </label>

          {!lockedCategoryId && (
            <label className="lg:hidden">
              <span className="sr-only">Category</span>
              <select
                value={categoryId}
                onChange={(e) => changeCategory(e.target.value)}
                className="h-11 w-full rounded-md border border-line bg-white px-3 text-sm outline-none focus:border-brand sm:w-56"
              >
                <option value={ALL}>All products ({countFor(ALL)})</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({countFor(cat.id)})
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        {/* Subcategory chips */}
        {subcategories.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {[{ id: ALL, name: "All" }, ...subcategories].map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => changeSubcategory(sub.id)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  subcategoryId === sub.id
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-white text-ink hover:border-brand hover:text-brand",
                )}
              >
                {sub.name}
              </button>
            ))}
          </div>
        )}

        {/* Result count */}
        <div className="mt-5 flex items-center justify-between text-sm text-muted">
          <p>
            Showing <span className="font-semibold text-ink">{shown.length}</span> of{" "}
            {filtered.length} products
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1 font-semibold text-brand hover:underline"
            >
              <X className="size-3.5" aria-hidden />
              Clear filters
            </button>
          )}
        </div>

        {/* Grid */}
        {shown.length > 0 ? (
          <div
            className={cn(
              "mt-5 grid gap-6 sm:grid-cols-2",
              lockedCategoryId ? "lg:grid-cols-3 xl:grid-cols-4" : "xl:grid-cols-3",
            )}
          >
            {shown.map((item, index) => (
              <ProductCard key={item.id} item={item} priority={index < 3} />
            ))}
          </div>
        ) : (
          <div className="mt-5">
            <EmptyState
              icon={PackageSearch}
              title="No products found"
              text="Try a different search term or category, or contact us for a custom requirement."
              action={
                <Button variant="outline" onClick={clearAll}>
                  Clear filters
                </Button>
              }
            />
          </div>
        )}

        {/* Show more */}
        {filtered.length > visible && (
          <div className="mt-10 text-center">
            <Button variant="outline" onClick={showMore}>
              Show more products ({filtered.length - visible} more)
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
