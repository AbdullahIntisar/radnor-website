import { z } from "zod";
import { BUYER_TYPES, QUOTE_INTERESTS, TIMELINES } from "@/data/quote";
import { MAX_QUANTITY } from "@/lib/quote-store";

/**
 * Shared by the forms (browser) and POST /api/quote + /api/contact (server).
 * The server always re-validates: browser checks are only for a better UX.
 */

const text = (label: string, max: number) =>
  z.string({ error: `${label} is required` }).trim().min(1, `${label} is required`).max(max, `${label} is too long`);

export const MAX_QUOTE_ITEMS = 200;

export const customerSchema = z.object({
  fullName: text("Full name", 100),
  companyName: text("Company name", 150),
  email: z.string({ error: "Business email is required" }).trim().min(1, "Business email is required").max(200).pipe(z.email("Enter a valid email address")),
  country: text("Country", 80),
  phone: z
    .string({ error: "Phone number is required" })
    .trim()
    .min(6, "Enter a valid phone number")
    .max(30, "Phone number is too long")
    .regex(/^[+\d\s().-]+$/, "Use digits, spaces and + ( ) - only"),
  website: z
    .string()
    .trim()
    .max(200, "Website is too long")
    .refine((v) => v === "" || /^https?:\/\/\S+\.\S+$/i.test(v), "Enter a full URL, e.g. https://example.com")
    .optional(),
  buyerType: z.union([z.enum(BUYER_TYPES), z.literal("")]).optional(),
  timeline: z.union([z.enum(TIMELINES), z.literal("")]).optional(),
  interests: z.array(z.enum(QUOTE_INTERESTS)).max(QUOTE_INTERESTS.length).optional(),
  message: z.string().trim().max(2000, "Message is too long (2,000 characters max)").optional(),
  consent: z.boolean().refine((v) => v === true, "Please agree so we can reply to your request"),
});

export const quoteItemSchema = z.object({
  productId: z.string().trim().min(1).max(64),
  quantity: z
    .number("Quantity must be a number")
    .int("Quantity must be a whole number")
    .min(1, "Quantity must be at least 1")
    .max(MAX_QUANTITY, `Quantity cannot exceed ${MAX_QUANTITY.toLocaleString("en-US")}`),
});

export const quoteRequestSchema = z.object({
  customer: customerSchema,
  items: z.array(quoteItemSchema).min(1, "Add at least one product").max(MAX_QUOTE_ITEMS),
  /** Random id created once per form; makes retries safe (no duplicate emails). */
  submissionId: z.uuid(),
  /** Honeypot: hidden from people, bots tend to fill it. Must be empty. */
  fax: z.string().max(200).optional(),
});

/* ---------- Contact form ---------- */

export const contactSchema = z.object({
  fullName: text("Full name", 100),
  companyName: z.string().trim().max(150, "Company name is too long").optional(),
  email: z.string({ error: "Email is required" }).trim().min(1, "Email is required").max(200).pipe(z.email("Enter a valid email address")),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long")
    .refine((v) => v === "" || (v.length >= 6 && /^[+\d\s().-]+$/.test(v)), "Enter a valid phone number")
    .optional(),
  country: z.string().trim().max(80, "Country is too long").optional(),
  message: z
    .string({ error: "Message is required" })
    .trim()
    .min(10, "Please write a little more (10 characters minimum)")
    .max(3000, "Message is too long (3,000 characters max)"),
});

/* ---------- Optional attachment (drawing, photo) on the contact form ---------- */

/** 3 MB: base64 adds a third, and Vercel functions accept request bodies up to 4.5 MB. */
export const ATTACHMENT_MAX_BYTES = 3 * 1024 * 1024;
export const ATTACHMENT_EXTENSIONS = ["pdf", "jpg", "jpeg", "png", "webp", "dwg", "dxf"] as const;
export const ATTACHMENT_ACCEPT = ATTACHMENT_EXTENSIONS.map((ext) => `.${ext}`).join(",");

export function attachmentExtension(filename: string): string {
  return filename.toLowerCase().split(".").pop() ?? "";
}

/** Browser-side check; the API repeats it on the decoded bytes. Returns an error message or null. */
export function checkAttachment(file: { name: string; size: number }): string | null {
  if (!(ATTACHMENT_EXTENSIONS as readonly string[]).includes(attachmentExtension(file.name))) {
    return "Please attach a PDF, JPG, PNG, WEBP, DWG or DXF file.";
  }
  if (file.size === 0) return "The selected file is empty.";
  if (file.size > ATTACHMENT_MAX_BYTES) return "The file is larger than 3 MB. Please compress it or send it by email.";
  return null;
}

export const attachmentSchema = z.object({
  filename: z
    .string()
    .trim()
    .min(1)
    .max(150, "File name is too long")
    .refine(
      (name) => (ATTACHMENT_EXTENSIONS as readonly string[]).includes(attachmentExtension(name)),
      "Please attach a PDF, JPG, PNG, WEBP, DWG or DXF file.",
    ),
  /** File bytes as base64 (no data: prefix). */
  content: z
    .string()
    .min(1)
    .max(Math.ceil((ATTACHMENT_MAX_BYTES * 4) / 3) + 8, "The file is larger than 3 MB.")
    .regex(/^[A-Za-z0-9+/]+={0,2}$/, "Invalid file."),
});

export const contactRequestSchema = z.object({
  contact: contactSchema,
  attachment: attachmentSchema.optional(),
  submissionId: z.uuid(),
  fax: z.string().max(200).optional(),
});

export type AttachmentInput = z.infer<typeof attachmentSchema>;

export type ContactInput = z.infer<typeof contactSchema>;

export type CustomerInput = z.infer<typeof customerSchema>;
export type QuoteRequestPayload = z.infer<typeof quoteRequestSchema>;

/** Response shape of /api/quote and /api/contact. */
export type QuoteApiResponse = { success: boolean; message: string };
export type ApiResponse = QuoteApiResponse;
