// About page copy, based on the client's own catalogue text.

export const aboutContent = {
  intro: {
    eyebrow: "Who we are",
    title: "A UAE-based trading house for surgical instruments",
    paragraphs: [
      "Radnor General Trading LLC is a UAE-based trading house specialising in surgical instruments, serving distributors, hospitals and healthcare professionals across the Middle East and around the world.",
      "Every Radnor instrument is produced by our long-standing specialist manufacturing partner, in ISO 9001, ISO 13485, CE-Mark and cGMP certified facilities. Combining a dependable UAE base with deep manufacturing expertise, we offer consistent quality, responsive service and a single, accountable point of supply.",
    ],
  },

  mission:
    "To supply surgical instruments of the highest quality at fair value, supporting the precision and efficiency of healthcare professionals, and to exceed our customers' expectations through superior products and attentive service.",
  vision:
    "To be a leading supplier of surgical instruments to healthcare facilities and specialists across the Middle East and worldwide, recognised for precision, reliability and the expertise of our team.",

  facts: [
    { label: "Based in", value: "United Arab Emirates" },
    { label: "Business type", value: "Trading house & B2B supplier" },
    { label: "Markets", value: "Middle East & worldwide" },
    { label: "Orders", value: "Bulk, custom & private label" },
  ],

  capabilities: {
    eyebrow: "Capabilities",
    title: "What we can do for you",
    items: [
      { title: "Full catalogue", text: "More than 5,300 item codes across 28 instrument categories." },
      { title: "Custom orders", text: "Special patterns, sizes and finishes made to your drawings or approved samples." },
      { title: "Private label & OEM", text: "Your brand by laser marking or etching, with private-label packaging." },
      { title: "Samples & shipping", text: "Pre-production samples for approval, then worldwide shipping by air or sea." },
    ],
  },

  // "The Manufacturing Process" (from the client's company profile), shown after Capabilities.
  process: {
    eyebrow: "The Manufacturing Process",
    steps: [
      { title: "Forging", text: "Premium D-2 steel is drop-forged by skilled workers, then trimmed, acid-cleaned and pickled." },
      { title: "Milling & Machining", text: "Imported milling and grinding machines cut joints, ratchets and serrations with precision." },
      { title: "Heat Treatment", text: "Vacuum-furnace hardening, managed by qualified specialists, for strength and durability." },
      { title: "Polishing & Grinding", text: "Electro-polishing and grinding with imported compounds give a flawless finish." },
      { title: "Tungsten Carbide", text: "T.C. inserts are fitted on dedicated machinery using German technology." },
      { title: "Passivation", text: "A 24-hour passivation cycle, repeated where required, protects against corrosion." },
      { title: "Surface Finishing", text: "Sandblasting with high-grade media creates uniform satin and matt surfaces." },
      { title: "Marking", text: "Stamping and laser etching meet global standards for branding and traceability." },
    ],
  },

  certifications: {
    eyebrow: "Quality & Compliance",
    title: "Certified manufacture",
    text: "All Radnor instruments are manufactured in certified facilities.",
    items: [
      { title: "ISO 9001 · Quality management" },
      { title: "ISO 13485 · Medical devices" },
      { title: "CE Mark · European conformity" },
      { title: "cGMP · Good manufacturing practice" },
    ] as { title: string; url?: string }[],
  },
};
