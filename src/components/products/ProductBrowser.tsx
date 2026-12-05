"use client";

import { useMemo, useState } from "react";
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

/** Search, category/subcategory filters and "show more" for the product grid. */
export function ProductBrowser({
  items,
  categories,
  lockedCategoryId,
  pageSize = 12,
}: ProductBrowserProps) {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState(lockedCategoryId ?? ALL);
  const [subcategoryId, setSubcategoryId] = useState(ALL);
  const [visible, setVisible] = useState(pageSize);

  const activeCategory = categories.find((c) => c.id === categoryId);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (categoryId !== ALL && item.categoryId !== categoryId) return false;
      if (subcategoryId !== ALL && item.subcategoryId !== subcategoryId)
        return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q)
      );
    });
  }, [items, query, categoryId, subcategoryId]);

  const countFor = (id: string) =>
    id === ALL ? items.length : items.filter((i) => i.categoryId === id).length;

  // Every filter change starts again from the first page of results.
  const changeCategory = (id: string) => {
    setCategoryId(id);
    setSubcategoryId(ALL);
    setVisible(pageSize);
  };
  const changeSubcategory = (id: string) => {
    setSubcategoryId(id);
    setVisible(pageSize);
  };
  const changeQuery = (value: string) => {
    setQuery(value);
    setVisible(pageSize);
  };
  const clearAll = () => {
    setQuery("");
    setCategoryId(lockedCategoryId ?? ALL);
    setSubcategoryId(ALL);
    setVisible(pageSize);
  };

  const hasFilters =
    query !== "" ||
    subcategoryId !== ALL ||
    (!lockedCategoryId && categoryId !== ALL);
  const shown = filtered.slice(0, visible);

  return (
    <div
      className={cn(
        "grid gap-8",
        !lockedCategoryId && "lg:grid-cols-[15rem_1fr]",
      )}
    >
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
                    "flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors",
                    categoryId === cat.id
                      ? "bg-brand font-semibold text-white"
                      : "text-ink hover:bg-surface hover:text-brand",
                  )}
                >
                  {cat.name}
                  <span
                    className={cn(
                      "text-xs",
                      categoryId === cat.id ? "text-white/70" : "text-muted",
                    )}
                  >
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
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
              aria-hidden
            />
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
        {activeCategory && activeCategory.subcategories.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {[{ id: ALL, name: "All" }, ...activeCategory.subcategories].map(
              (sub) => (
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
              ),
            )}
          </div>
        )}

        {/* Result count */}
        <div className="mt-5 flex items-center justify-between text-sm text-muted">
          <p>
            Showing{" "}
            <span className="font-semibold text-ink">{shown.length}</span> of{" "}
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
              lockedCategoryId
                ? "lg:grid-cols-3 xl:grid-cols-4"
                : "xl:grid-cols-3",
            )}
          >
            {shown.map((item) => (
              <ProductCard key={item.id} item={item} />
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
            <Button
              variant="outline"
              onClick={() => setVisible((v) => v + pageSize)}
            >
              Show more products ({filtered.length - visible} more)
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
