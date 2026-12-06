/** Choices on the quote request form. Shared by the form and server validation. */

export const BUYER_TYPES = [
  "Distributor or wholesaler",
  "Hospital or clinic",
  "Retailer or online store",
  "Government or tender",
  "Other",
] as const;

export const TIMELINES = ["As soon as possible", "Within 1 month", "1 to 3 months", "Just planning"] as const;

export const QUOTE_INTERESTS = [
  "Prices",
  "MOQ and lead time",
  "Samples",
  "Private label / OEM",
  "Certificates",
  "Sterile packing",
] as const;
