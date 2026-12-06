"use client";

import { useEffect, useState } from "react";
import { Check, Plus } from "lucide-react";
import { Button } from "@/components/common/Button";
import { useQuote, useQuoteDrawer } from "@/hooks/useQuote";
import { cn } from "@/lib/utils";
import type { ProductListItem } from "@/types/product";

type AddToQuoteButtonProps = {
  item: ProductListItem;
  quantity?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Open the quote list drawer after adding (used on the product page). */
  openList?: boolean;
  label?: string;
};

/** Adds a product to the quote list and briefly confirms with "Added". */
export function AddToQuoteButton({
  item,
  quantity = 1,
  size = "md",
  className,
  openList = false,
  label = "Add to Quote",
}: AddToQuoteButtonProps) {
  const { add } = useQuote();
  const drawer = useQuoteDrawer();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(timer);
  }, [added]);

  function handleClick() {
    add(
      { productId: item.id, name: item.name, sku: item.sku, href: item.href, image: item.image },
      quantity,
    );
    setAdded(true);
    if (openList) drawer.open();
  }

  return (
    <Button
      size={size}
      onClick={handleClick}
      aria-live="polite"
      className={cn("whitespace-nowrap", added && "bg-green-700 hover:bg-green-700", className)}
    >
      {added ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
      {added ? "Added" : label}
    </Button>
  );
}
