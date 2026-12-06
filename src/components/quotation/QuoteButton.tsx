"use client";

import { ClipboardList } from "lucide-react";
import { useQuoteDrawer } from "@/hooks/useQuote";
import { QuoteCount } from "./QuoteCount";
import { QuoteDrawer } from "./QuoteDrawer";

/** Header icon that opens the quote list drawer. The drawer is mounted here once for the whole site. */
export function QuoteButton() {
  const { open } = useQuoteDrawer();

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Open quote list"
        aria-haspopup="dialog"
        className="relative inline-flex size-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface hover:text-brand"
      >
        <ClipboardList className="size-5" aria-hidden />
        <QuoteCount />
      </button>
      <QuoteDrawer />
    </>
  );
}
