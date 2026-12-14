import { getCategories, getCategoryHref, getFeaturedCategories } from "@/lib/products";

// Site-wide settings. Replace every "PLACEHOLDER" value with client-provided details.
export const siteConfig = {
  name: "Radnor General Trading LLC",
  shortName: "Radnor",
  url: "https://radnor.ae",
  description:
    "UAE-based trading house supplying surgical instruments to distributors, hospitals and healthcare professionals worldwide.",

  contact: {
    email: "info@radnor.ae", // general contact; form submissions go to QUOTE_RECEIVER_EMAIL (sales@radnor.ae)
    phone: "", // empty = phone line hidden; add the UAE number when it is ready
    whatsapp: "923344455392", // TEMPORARY: client will send the UAE WhatsApp number. Digits only, used in wa.me links
    whatsappDisplay: "+92 334 4455392", // how the WhatsApp number is shown on the page
    address: "United Arab Emirates",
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

  // Short list for the footer (categories with "featured": true).
  featuredCategories: getFeaturedCategories().map((c) => ({
    label: c.name,
    href: getCategoryHref(c),
  })),
};
