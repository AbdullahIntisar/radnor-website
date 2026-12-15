/**
 * Website policies, from the client's "Radnor website policies" document (2026-12-15).
 * To change wording, edit the text here; each policy page renders from this file.
 * Block types: "p" paragraph, "ul" bullet list, "ol" numbered list.
 */

export type PolicyBlock =
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] };
export type PolicySection = { title: string; blocks: PolicyBlock[] };
export type Policy = {
  slug: string;
  title: string;
  description: string;
  intro: PolicyBlock[];
  sections: PolicySection[];
};

/** Shown under each policy title. Update when the client changes a policy. */
export const POLICIES_UPDATED = "15 December 2026";

export const policies: Policy[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description:
      "How Radnor General Trading collects, uses and protects personal information on radnor.ae and in the course of its business.",
    intro: [
      {
        type: "p",
        text: "Radnor General Trading FZE-LLC respects your privacy. This policy explains how we collect, use and protect personal information through radnor.ae and in the course of our business.",
      },
    ],
    sections: [
      {
        title: "Information we collect",
        blocks: [
          {
            type: "ul",
            items: [
              "Contact details you provide, such as your name, company, job title, email address, phone number and country.",
              "Business information shared in inquiries, quotations, orders and correspondence.",
              "Basic technical data collected automatically when you visit our website, such as IP address, browser type, pages visited and cookies.",
            ],
          },
        ],
      },
      {
        title: "How we use your information",
        blocks: [
          {
            type: "ul",
            items: [
              "To respond to inquiries and prepare quotations.",
              "To process, ship and support orders.",
              "To send product updates or catalogues where you have requested them or where permitted by law.",
              "To operate, secure and improve our website.",
              "To meet our legal, tax and regulatory obligations.",
            ],
          },
        ],
      },
      {
        title: "Sharing your information",
        blocks: [
          {
            type: "p",
            text: "We do not sell personal information. We share it only where necessary with:",
          },
          {
            type: "ul",
            items: [
              "Manufacturing, logistics, shipping and payment partners involved in fulfilling your order.",
              "Service providers that host or support our website and communications.",
              "Government or regulatory authorities, where required by law.",
            ],
          },
        ],
      },
      {
        title: "Cookies",
        blocks: [
          {
            type: "p",
            text: "Our website may use cookies to function properly and to understand how visitors use it. You can disable cookies in your browser settings, though some features may not work as intended.",
          },
        ],
      },
      {
        title: "Data security and retention",
        blocks: [
          {
            type: "p",
            text: "We take reasonable measures to protect personal information. No method of transmission or storage is completely secure, so we cannot guarantee absolute security. We keep information only for as long as needed for the purposes above or as required by law.",
          },
        ],
      },
      {
        title: "International transfers",
        blocks: [
          {
            type: "p",
            text: "We serve customers worldwide, so your information may be processed in countries other than your own. We take reasonable steps to keep it protected wherever it is handled.",
          },
        ],
      },
      {
        title: "Your choices",
        blocks: [
          {
            type: "p",
            text: "You may ask to access, correct or delete your personal information, or to stop receiving marketing messages, by emailing info@radnor.ae. We will respond within a reasonable time, subject to our legal obligations.",
          },
        ],
      },
      {
        title: "Third-party websites",
        blocks: [
          {
            type: "p",
            text: "Our website may link to other websites. We are not responsible for their content or privacy practices.",
          },
        ],
      },
      {
        title: "Changes to this policy",
        blocks: [
          {
            type: "p",
            text: "We may update this policy from time to time. The current version will always be posted on this page with its effective date.",
          },
        ],
      },
      {
        title: "Contact",
        blocks: [
          {
            type: "p",
            text: "Radnor General Trading FZE-LLC, United Arab Emirates",
          },
          {
            type: "p",
            text: "Email: info@radnor.ae",
          },
        ],
      },
    ],
  },
  {
    slug: "return-policy",
    title: "Return Policy",
    description:
      "When and how Radnor accepts returns of surgical instruments, and which items cannot be returned.",
    intro: [
      {
        type: "p",
        text: "All Radnor products are inspected before dispatch. If something is not right with your order, this policy explains when and how a return may be accepted.",
      },
    ],
    sections: [
      {
        title: "Inspection on delivery",
        blocks: [
          {
            type: "p",
            text: "Please inspect all goods on receipt. Any shortage, transit damage or discrepancy from the confirmed order should be reported in writing to info@radnor.ae within 7 days of delivery, with your order number and supporting photos. Manufacturing defects should be reported promptly once discovered.",
          },
        ],
      },
      {
        title: "Eligible returns",
        blocks: [
          {
            type: "p",
            text: "Returns are accepted only with our prior written approval, and only for:",
          },
          {
            type: "ul",
            items: [
              "Products damaged in transit.",
              "Products that differ from the confirmed order.",
              "Products with a manufacturing defect.",
            ],
          },
          {
            type: "p",
            text: "Any other return is at our sole discretion, and a restocking charge may apply.",
          },
        ],
      },
      {
        title: "Non-returnable items",
        blocks: [
          {
            type: "ul",
            items: [
              "Custom-made items, or items made to a customer's specifications or drawings.",
              "Items with customer logos, engraving or private-label marking.",
              "Items that have been altered, repaired or reprocessed by anyone other than Radnor.",
              "Items damaged by misuse, improper handling, or cleaning or sterilization contrary to instructions.",
              "Opened single-use or disposable items.",
              "Items returned without their original packaging or labelling, unless the packaging itself was damaged in transit.",
            ],
          },
        ],
      },
      {
        title: "How to return",
        blocks: [
          {
            type: "ol",
            items: [
              "Contact info@radnor.ae with your order number, the items concerned and the reason for return.",
              "We will review the request and, if approved, send return instructions.",
              "Ship the items as instructed. Returns sent without approval may be refused.",
            ],
          },
          {
            type: "p",
            text: "Any item that has been in clinical use must be cleaned and decontaminated before return and declared as such.",
          },
        ],
      },
      {
        title: "Return shipping",
        blocks: [
          {
            type: "p",
            text: "Where a return results from our error or a manufacturing defect, we will cover reasonable return shipping costs by a method we agree in advance. In all other cases, the customer is responsible for return shipping, insurance, customs duties and taxes.",
          },
        ],
      },
      {
        title: "Outcome",
        blocks: [
          {
            type: "p",
            text: "Once we have received and inspected the returned items, we will, at our discretion, repair or replace them, issue a credit note, or issue a refund under our Refund Policy.",
          },
        ],
      },
      {
        title: "Contact",
        blocks: [
          {
            type: "p",
            text: "Radnor General Trading FZE-LLC, United Arab Emirates",
          },
          {
            type: "p",
            text: "Email: info@radnor.ae",
          },
        ],
      },
    ],
  },
  {
    slug: "refund-policy",
    title: "Refund Policy",
    description:
      "When Radnor issues refunds, how order cancellations work, and how refunds are processed.",
    intro: [
      {
        type: "p",
        text: "This policy explains when Radnor may issue a refund and how refunds are processed. It should be read together with our Return Policy.",
      },
    ],
    sections: [
      {
        title: "When a refund may be issued",
        blocks: [
          {
            type: "ul",
            items: [
              "For a return approved under our Return Policy, where repair, replacement or credit is not suitable.",
              "For an order, or part of an order, that we cancel and are unable to supply.",
              "For a duplicate payment or overpayment.",
            ],
          },
        ],
      },
      {
        title: "Order cancellations",
        blocks: [
          {
            type: "p",
            text: "An order may be cancelled only with our written agreement and before it is dispatched. Custom-made, logo-marked or private-label orders cannot be cancelled once production has started. Costs already incurred, such as materials, production work or third-party charges, may be deducted from any refund.",
          },
        ],
      },
      {
        title: "Non-refundable amounts",
        blocks: [
          {
            type: "p",
            text: "Unless the refund results from our error, the following are not refundable:",
          },
          {
            type: "ul",
            items: [
              "Original shipping, freight and insurance charges.",
              "Customs duties, taxes and import fees.",
              "Bank charges, transfer fees and currency exchange differences.",
            ],
          },
        ],
      },
      {
        title: "Refund method and timing",
        blocks: [
          {
            type: "p",
            text: "Approved refunds are made to the original payment method, or by bank transfer to the account that made the payment, in the invoiced currency. Refunds for returned goods are processed after the goods are received and inspected. We process approved refunds within a reasonable time; the final timing depends on the banks involved.",
          },
        ],
      },
      {
        title: "Credit notes",
        blocks: [
          {
            type: "p",
            text: "With your agreement, we may issue a credit note against future orders instead of a refund.",
          },
        ],
      },
      {
        title: "Contact",
        blocks: [
          {
            type: "p",
            text: "Radnor General Trading FZE-LLC, United Arab Emirates",
          },
          {
            type: "p",
            text: "Email: info@radnor.ae",
          },
        ],
      },
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    description:
      "Terms for using radnor.ae and for all quotations, orders and sales by Radnor General Trading.",
    intro: [
      {
        type: "p",
        text: "These terms apply to your use of radnor.ae and to all quotations, orders and sales by Radnor General Trading FZE-LLC. By using our website or placing an order, you agree to these terms.",
      },
    ],
    sections: [
      {
        title: "1. Application",
        blocks: [
          {
            type: "p",
            text: "These terms apply to every order unless we agree otherwise in writing. Any terms in a buyer's purchase order or other documents do not apply unless we accept them in writing.",
          },
        ],
      },
      {
        title: "2. Website information",
        blocks: [
          {
            type: "p",
            text: "Content on our website and in our catalogues is for general information only. Product images are illustrative, and specifications may change without notice. We do not guarantee that the website will be uninterrupted, error-free or always up to date.",
          },
        ],
      },
      {
        title: "3. Professional use and compliance",
        blocks: [
          {
            type: "p",
            text: "Our products are intended for use by qualified healthcare and beauty professionals. The buyer is responsible for complying with all laws, registrations and import requirements in the destination country, and for the correct use, cleaning, sterilization and maintenance of the products.",
          },
        ],
      },
      {
        title: "4. Quotations and orders",
        blocks: [
          {
            type: "p",
            text: "Quotations are valid for the period stated on them. An order becomes binding only when we confirm it in writing, by order confirmation or proforma invoice. We may decline any order at our discretion.",
          },
        ],
      },
      {
        title: "5. Prices and payment",
        blocks: [
          {
            type: "p",
            text: "Prices are as quoted, in the currency stated. Unless stated otherwise, prices exclude shipping, insurance, taxes, customs duties and bank charges. Payment terms are as stated on the proforma invoice or order confirmation, and we may require full or partial advance payment. We may hold or suspend an order until payment is received in full.",
          },
        ],
      },
      {
        title: "6. Delivery",
        blocks: [
          {
            type: "p",
            text: "Delivery terms are as stated in our order confirmation. Delivery dates are estimates, and we are not liable for delays caused by carriers, customs or events beyond our reasonable control. Unless agreed otherwise, the buyer is responsible for import clearance, permits, duties and taxes.",
          },
        ],
      },
      {
        title: "7. Ownership and risk",
        blocks: [
          {
            type: "p",
            text: "Risk passes to the buyer according to the agreed delivery terms. Ownership of the products passes to the buyer only once we have received payment in full.",
          },
        ],
      },
      {
        title: "8. Product quality",
        blocks: [
          {
            type: "p",
            text: "Products are supplied free from manufacturing defects. If a product shows a manufacturing defect reported under our Return Policy, our sole obligation is, at our option, to repair or replace it, issue a credit note, or refund the price paid for that item. This does not cover normal wear, misuse, improper handling, cleaning or sterilization, or any alteration or repair not made by us.",
          },
        ],
      },
      {
        title: "9. Limitation of liability",
        blocks: [
          {
            type: "p",
            text: "To the fullest extent permitted by law, we are not liable for any indirect or consequential loss, including loss of profit, business or revenue. Our total liability for any order is limited to the amount paid for the products concerned. We are not responsible for how products are used after delivery.",
          },
        ],
      },
      {
        title: "10. Intellectual property",
        blocks: [
          {
            type: "p",
            text: "All website content, including our name, logo, text, images and catalogues, belongs to Radnor or its licensors. It may not be copied, reproduced or used without our prior written permission.",
          },
        ],
      },
      {
        title: "11. Force majeure",
        blocks: [
          {
            type: "p",
            text: "We are not liable for any delay or failure to perform caused by events beyond our reasonable control, including natural disasters, war, government action, epidemics, strikes, or transport and supply disruptions.",
          },
        ],
      },
      {
        title: "12. Governing law",
        blocks: [
          {
            type: "p",
            text: "These terms are governed by the laws of the United Arab Emirates. Any dispute will be subject to the jurisdiction of the competent courts of the United Arab Emirates.",
          },
        ],
      },
      {
        title: "13. Changes to these terms",
        blocks: [
          {
            type: "p",
            text: "We may update these terms from time to time. The current version will always be posted on this page. Orders are governed by the terms in effect when the order is confirmed.",
          },
        ],
      },
      {
        title: "14. Contact",
        blocks: [
          {
            type: "p",
            text: "Radnor General Trading FZE-LLC, United Arab Emirates",
          },
          {
            type: "p",
            text: "Email: info@radnor.ae",
          },
        ],
      },
    ],
  },
];

export function getPolicy(slug: string): Policy {
  const policy = policies.find((p) => p.slug === slug);
  if (!policy) throw new Error(`Unknown policy: ${slug}`);
  return policy;
}
