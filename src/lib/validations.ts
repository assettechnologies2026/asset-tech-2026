import { z } from "zod";

const clean = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep this under ${max} characters`)
    .transform((v) => v.replace(/<[^>]*>/g, "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ""));

const phone = z
  .string()
  .trim()
  .max(20)
  .refine((v) => v === "" || /^[+()\d\s-]{7,20}$/.test(v), "Enter a valid phone number");

const base = {
  fullName: clean(100).refine((v) => v.length >= 2, "Enter your full name"),
  company: clean(120).optional().default(""),
  email: z.string().trim().toLowerCase().email("Enter a valid business email").max(150),
  phone: phone.optional().default(""),
  message: clean(2000).optional().default(""),
  // Honeypot: real users never fill this in.
  website: z.string().max(0).optional().default(""),
};

export const contactSchema = z.object({
  type: z.literal("contact"),
  ...base,
  category: clean(80).optional().default(""),
  message: clean(2000).refine((v) => v.length >= 10, "Tell us a little more (at least 10 characters)"),
});

export const quoteSchema = z.object({
  type: z.literal("quote"),
  ...base,
  company: clean(120).refine((v) => v.length >= 2, "Enter your company name"),
  category: clean(80).refine((v) => v.length > 0, "Choose a product category"),
  requirement: clean(300).refine((v) => v.length >= 3, "Describe the product or service you need"),
  quantity: clean(40).refine((v) => v.length > 0, "Enter an estimated quantity"),
  budget: clean(60).optional().default(""),
});

export const enquirySchema = z.discriminatedUnion("type", [contactSchema, quoteSchema]);

export type ContactInput = z.input<typeof contactSchema>;
export type QuoteInput = z.input<typeof quoteSchema>;
export type EnquiryData = z.output<typeof enquirySchema>;
