import type { QuoteItem } from "@/types/quotation";

/**
 * Quote list kept in the browser's localStorage.
 * Components read it through the useQuote() hook; nothing is sent to a server here.
 */

const STORAGE_KEY = "radnor-quote-v1";
export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 100000;
const MAX_ITEMS = 200;

const EMPTY: QuoteItem[] = [];
let cache: QuoteItem[] | null = null;
const listeners = new Set<() => void>();

export function clampQuantity(value: number): number {
  if (!Number.isFinite(value)) return MIN_QUANTITY;
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.round(value)));
}

function isQuoteItem(value: unknown): value is QuoteItem {
  const v = value as QuoteItem;
  return (
    typeof v === "object" &&
    v !== null &&
    typeof v.productId === "string" &&
    typeof v.name === "string" &&
    typeof v.sku === "string" &&
    typeof v.href === "string" &&
    typeof v.quantity === "number"
  );
}

function read(): QuoteItem[] {
  if (cache) return cache;
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed.filter(isQuoteItem) : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(items: QuoteItem[]) {
  cache = items;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage full or blocked (private mode): the list still works until the tab closes.
  }
  listeners.forEach((listener) => listener());
}

export const quoteStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    // Keep several open tabs in sync.
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        cache = null;
        listener();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },

  getSnapshot: read,
  getServerSnapshot: () => EMPTY,

  /** Adds a product, or increases its quantity if it is already in the list. */
  add(item: Omit<QuoteItem, "quantity">, quantity = 1) {
    const items = read();
    const existing = items.find((i) => i.productId === item.productId);
    if (existing) {
      write(
        items.map((i) =>
          i.productId === item.productId ? { ...i, quantity: clampQuantity(i.quantity + quantity) } : i,
        ),
      );
    } else if (items.length < MAX_ITEMS) {
      write([...items, { ...item, quantity: clampQuantity(quantity) }]);
    }
  },

  setQuantity(productId: string, quantity: number) {
    write(
      read().map((i) => (i.productId === productId ? { ...i, quantity: clampQuantity(quantity) } : i)),
    );
  },

  remove(productId: string) {
    write(read().filter((i) => i.productId !== productId));
  },

  clear() {
    write([]);
  },
};
