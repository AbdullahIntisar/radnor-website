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
  subcategories: Subcategory[];
};
