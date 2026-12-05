"use client";

import { useQuote } from "@/hooks/useQuote";

/** Small gold badge on the header icon. Hidden when the list is empty. */
export function QuoteCount() {
  const { count } = useQuote();
  if (count === 0) return null;

  return (
    <span className="absolute right-0.5 top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-gold px-1 text-[0.65rem] font-bold text-navy">
      {count > 99 ? "99+" : count}
    </span>
  );
}
