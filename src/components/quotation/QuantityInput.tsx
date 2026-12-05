"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { clampQuantity, MAX_QUANTITY, MIN_QUANTITY } from "@/lib/quote-store";
import { cn } from "@/lib/utils";

type QuantityInputProps = {
  value: number;
  onChange: (value: number) => void;
  id?: string;
  label?: string;
  size?: "sm" | "md";
};

/** − / number / + control. Typing is free; the value is corrected when the field loses focus. */
export function QuantityInput({ value, onChange, id, label = "Quantity", size = "md" }: QuantityInputProps) {
  const [draft, setDraft] = useState<string | null>(null);

  const commit = (raw: string) => {
    setDraft(null);
    onChange(clampQuantity(Number(raw)));
  };

  return (
    <div className={cn("flex items-center rounded-md border border-line bg-white", size === "md" ? "h-11" : "h-9")}>
      <button
        type="button"
        onClick={() => onChange(clampQuantity(value - 1))}
        disabled={value <= MIN_QUANTITY}
        aria-label={`Decrease ${label.toLowerCase()}`}
        className={cn(
          "flex h-full items-center justify-center text-ink transition-colors hover:text-brand disabled:opacity-40",
          size === "md" ? "w-11" : "w-9",
        )}
      >
        <Minus className="size-4" aria-hidden />
      </button>
      <input
        id={id}
        aria-label={label}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={draft ?? String(value)}
        onChange={(e) => setDraft(e.target.value.replace(/\D/g, ""))}
        onBlur={(e) => commit(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.currentTarget.blur();
        }}
        className={cn(
          "h-full border-x border-line text-center text-sm font-semibold outline-none focus:bg-surface",
          size === "md" ? "w-20" : "w-16",
        )}
      />
      <button
        type="button"
        onClick={() => onChange(clampQuantity(value + 1))}
        disabled={value >= MAX_QUANTITY}
        aria-label={`Increase ${label.toLowerCase()}`}
        className={cn(
          "flex h-full items-center justify-center text-ink transition-colors hover:text-brand disabled:opacity-40",
          size === "md" ? "w-11" : "w-9",
        )}
      >
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}
