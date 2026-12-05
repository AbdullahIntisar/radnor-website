"use client";

import { useSyncExternalStore } from "react";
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
