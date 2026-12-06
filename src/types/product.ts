export type ProductSpecification = {
  label: string;
  value: string;
};

export type ProductDocument = {
  title: string;
  url: string;
  type: string;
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
  /** Short bullet points shown as "Key features". */
  features?: string[];
  images: string[];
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
};
