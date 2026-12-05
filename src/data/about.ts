// About page copy. PLACEHOLDER text until the client supplies approved company information.

export const aboutContent = {
  intro: {
    eyebrow: "Who we are",
    title: "Manufacturer and supplier of surgical and medical instruments",
    paragraphs: [
      "Radnor General Trading is a manufacturer and B2B supplier based in Sialkot, Pakistan. We produce surgical, dental, beauty and hospital instruments for distributors and businesses around the world.",
      "Our team handles manufacturing, finishing and inspection in-house, which lets us keep quality consistent and respond quickly to custom requirements and repeat orders.",
    ],
  },

  facts: [
    { label: "Based in", value: "Sialkot, Pakistan" },
    { label: "Business type", value: "Manufacturer & B2B supplier" },
    { label: "Markets", value: "UAE, Europe & worldwide" },
    { label: "Orders", value: "Bulk, repeat & custom" },
  ],

  capabilities: {
    eyebrow: "Capabilities",
    title: "What we can do for you",
    items: [
      {
        title: "Standard catalogue",
        text: "Hundreds of instrument patterns ready for production.",
      },
      {
        title: "Custom patterns",
        text: "Instruments made to your drawing or sample.",
      },
      {
        title: "Private labelling",
        text: "Your brand laser-marked on instruments and packaging.",
      },
      {
        title: "Export packing",
        text: "Individual and bulk packing suitable for international shipping.",
      },
    ],
  },

  certifications: {
    eyebrow: "Quality & Compliance",
    title: "Certifications",
    text: "Certificates will be listed here once supplied by Radnor.",
    items: [] as { title: string; url?: string }[],
  },
};
