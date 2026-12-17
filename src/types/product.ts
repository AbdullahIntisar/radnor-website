export type ProductSpecification = {
  label: string;
  value: string;
};

export type ProductDocument = {
  title: string;
  url: string;
  type: string;
};

/** One orderable item code under a product picture (e.g. a size or pattern). */
export type ProductVariant = {
  sku: string;
  description?: string;
};

/** What an instrument is used for, and the item codes that text applies to. */
export type ProductUse = {
  text: string;
  codes: string[];
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  sku: string;
  categoryId: string;
  subcategoryId?: string;
  shortDescription?: string;
  description?: string;
  /** From the Excel "Uses" column; shown in place of the description. */
  uses?: ProductUse[];
  /** Short bullet points shown as "Key features". */
  features?: string[];
  images: string[];
  /** Several item codes sharing one picture. Empty or missing = the product's own sku is the only code. */
  variants?: ProductVariant[];
  specifications?: ProductSpecification[];
  documents?: ProductDocument[];
  featured: boolean;
  status: "active" | "inactive";
};

export type Subcategory = {
  id: string;
  name: string;
  slug: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  /** Shown on the home page and in the footer (max 6 used). */
  featured?: boolean;
  subcategories: Subcategory[];
};

/** Lightweight product shape used by cards and the catalogue browser. */
export type ProductListItem = {
  id: string;
  name: string;
  sku: string;
  image?: string;
  href: string;
  categoryId: string;
  categoryName: string;
  subcategoryId?: string;
  /** Number of item codes (1 when the product has no variants). */
  codeCount: number;
  /** All item codes, used by search. */
  codes: string[];
};
