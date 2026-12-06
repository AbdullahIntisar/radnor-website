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

export const contactRequestSchema = z.object({
  contact: contactSchema,
  submissionId: z.uuid(),
  fax: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type CustomerInput = z.infer<typeof customerSchema>;
export type QuoteRequestPayload = z.infer<typeof quoteRequestSchema>;

/** Response shape of /api/quote and /api/contact. */
export type QuoteApiResponse = { success: boolean; message: string };
export type ApiResponse = QuoteApiResponse;
