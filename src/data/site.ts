import { getCategories, getCategoryHref } from "@/lib/products";

// Site-wide settings. Replace every "PLACEHOLDER" value with client-provided details.
export const siteConfig = {
  name: "Radnor General Trading",
  shortName: "Radnor",
  url: "https://radnor.ae",
  description:
    "Manufacturer and B2B supplier of surgical and medical products from Sialkot, Pakistan.",

  contact: {
    email: "info@radnor.ae", // PLACEHOLDER
    phone: "+92 300 0000000", // PLACEHOLDER
    whatsapp: "923000000000", // PLACEHOLDER: digits only, used in wa.me links
    address: "Sialkot, Pakistan", // PLACEHOLDER: full address later
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  // Built from src/data/categories.json, so menus update when categories change.
  productCategories: getCategories().map((c) => ({
    label: c.name,
    href: getCategoryHref(c),
  })),
};
