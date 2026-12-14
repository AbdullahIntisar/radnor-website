"use client";

import { createContext, useContext, useState } from "react";

type Selection = {
  /** Index of the image shown in the main gallery. */
  activeImage: number;
  /** Item code picked in the code list (highlights its row), or null. */
  selectedSku: string | null;
  showImage: (index: number) => void;
  selectCode: (sku: string, imageIndex?: number) => void;
};

const SelectionContext = createContext<Selection | null>(null);

/** Links the product gallery and the item-code list: picking a code shows its photo. */
export function ProductSelectionProvider({ children }: { children: React.ReactNode }) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSku, setSelectedSku] = useState<string | null>(null);

  const value: Selection = {
    activeImage,
    selectedSku,
    showImage: (index) => {
      setActiveImage(index);
      setSelectedSku(null);
    },
    selectCode: (sku, imageIndex) => {
      setSelectedSku(sku);
      if (imageIndex !== undefined) setActiveImage(imageIndex);
    },
  };

  return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>;
}

export function useProductSelection(): Selection {
  const ctx = useContext(SelectionContext);
  if (!ctx) throw new Error("useProductSelection must be used inside ProductSelectionProvider");
  return ctx;
}
