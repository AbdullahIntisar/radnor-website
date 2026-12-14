// Homepage copy, based on the client's own catalogue text (Radnor Surgical Instruments Catalogue).

export const homeContent = {
  hero: {
    eyebrow: "Surgical Instruments · United Arab Emirates",
    title: "World-Focused. Emirates-Based.",
    text: "A UAE-based trading house supplying precision surgical instruments to distributors, hospitals and healthcare professionals across the Middle East and worldwide.",
    highlights: ["5,300+ item codes", "Bulk & private-label orders", "Quote within 24 hours"],
  },

  categories: {
    eyebrow: "Our Range",
    title: "Product Categories",
    text: "28 categories from our surgical instruments catalogue. Every item is available for bulk and B2B quotation.",
  },

  featured: {
    eyebrow: "Featured",
    title: "Popular Products",
    text: "A selection of instruments frequently requested by our buyers.",
  },

  about: {
    eyebrow: "About Radnor",
    title: "One accountable point of supply",
    paragraphs: [
      "Radnor General Trading LLC is a UAE-based trading house specialising in surgical instruments, serving distributors, hospitals and healthcare professionals across the Middle East and around the world.",
      "Every Radnor instrument is produced by our long-standing specialist manufacturing partner. Combining a dependable UAE base with deep manufacturing expertise, we offer consistent quality, responsive service and a single, accountable point of supply.",
    ],
    points: ["Emirates-based trading house", "Custom & private-label supply", "ISO · CE · cGMP certified manufacture"],
  },

  whyUs: {
    eyebrow: "Why Radnor",
    title: "Our quality promise",
    text: "Each Radnor instrument is made to the exact standard of the samples approved by our buyers.",
    items: [
      {
        title: "Premium stainless steel",
        text: "Only stainless steel of the correct specification is used, and every batch is tested for hardening and tempering.",
      },
      {
        title: "Precise action",
        text: "Ratchets, serrations and joints are adjusted for smooth, secure action, with a flawless finish on every piece.",
      },
      {
        title: "Inspected at every stage",
        text: "Quality-control inspection at every stage in line with ISO requirements. Any quality claim is settled promptly.",
      },
      {
        title: "Bulk, custom & OEM",
        text: "Volume pricing for distributors, hospitals and tenders, custom patterns to your drawings, and private labelling.",
      },
    ],
  },

  manufacturing: {
    eyebrow: "Manufacturing Partner",
    title: "Excellence at source",
    text: "Radnor instruments are made by our specialist partner, where almost every stage of production is completed in-house, from raw steel to the finished, inspected instrument.",
    steps: [
      { title: "Forging", text: "Premium D-2 steel drop-forged, then trimmed, acid-cleaned and pickled." },
      { title: "Milling & machining", text: "Joints, ratchets and serrations cut with precision milling and grinding machines." },
      { title: "Heat treatment", text: "Vacuum-furnace hardening for strength and durability." },
      { title: "Polishing & grinding", text: "Electro-polishing and grinding for a flawless finish." },
      { title: "Tungsten carbide", text: "T.C. inserts fitted on dedicated machinery." },
      { title: "Passivation", text: "A 24-hour passivation cycle protects against corrosion." },
      { title: "Surface finishing", text: "Sandblasting for uniform satin and matt surfaces." },
      { title: "Marking", text: "Stamping and laser etching for branding and traceability." },
    ],
  },

  cta: {
    title: "Looking for a dependable instrument supplier?",
    text: "Explore our catalogue and send us your item codes and quantities for a customised quotation.",
  },
} as const;
