"use client";

import { useSyncExternalStore } from "react";
import { quoteDrawer } from "@/lib/quote-drawer";
import { quoteStore } from "@/lib/quote-store";

/** Current quote list plus actions. Re-renders whenever the list changes. */
export function useQuote() {
  const items = useSyncExternalStore(
    quoteStore.subscribe,
    quoteStore.getSnapshot,
    quoteStore.getServerSnapshot,
  );

  return {
    items,
    count: items.length,
    totalUnits: items.reduce((sum, i) => sum + i.quantity, 0),
    add: quoteStore.add,
    setQuantity: quoteStore.setQuantity,
    remove: quoteStore.remove,
    clear: quoteStore.clear,
  };
}

const noopSubscribe = () => () => {};

/** False during server render and hydration, true once running in the browser. */
export function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

/** Whether the quote list drawer is open, plus open/close actions. */
export function useQuoteDrawer() {
  const isOpen = useSyncExternalStore(
    quoteDrawer.subscribe,
    quoteDrawer.getSnapshot,
    quoteDrawer.getServerSnapshot,
  );
  return { isOpen, open: quoteDrawer.open, close: quoteDrawer.close };
}
