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

  // TEMPORARY: replaced by real categories from the client's Excel file (Phase 3)
  productCategories: [
    { label: "Surgical Instruments", href: "/products/surgical-instruments" },
    { label: "Dental Instruments", href: "/products/dental-instruments" },
    { label: "Beauty & Manicure", href: "/products/beauty-manicure" },
    {
      label: "Veterinary Instruments",
      href: "/products/veterinary-instruments",
    },
    { label: "Hospital Supplies", href: "/products/hospital-supplies" },
  ],
} as const;
