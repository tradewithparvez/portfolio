import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(255),
  // Honeypot — real users never fill this hidden field.
  website: z.string().max(0).optional().or(z.literal("")),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  subject: z.string().trim().min(3, "Subject is too short").max(150),
  message: z.string().trim().min(20, "Tell me a bit more (20+ characters)").max(5000),
  website: z.string().max(0).optional().or(z.literal("")),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const tradeSchema = z.object({
  symbol: z.string().trim().min(1).max(20).toUpperCase(),
  market: z.enum(["forex", "crypto", "indices", "commodities", "stocks"]),
  direction: z.enum(["long", "short"]),
  outcome: z.enum(["win", "loss", "breakeven", "open"]),
  timeframe: z.string().trim().min(1).max(10),
  entry_price: z.coerce.number().positive(),
  exit_price: z.coerce.number().positive().optional().or(z.literal("")),
  stop_loss: z.coerce.number().positive(),
  take_profit: z.coerce.number().positive().optional().or(z.literal("")),
  result_r: z.coerce.number().min(-100).max(100).optional().or(z.literal("")),
  setup_name: z.string().trim().min(2).max(100),
  analysis: z.string().max(20000).optional(),
  lessons: z.string().max(5000).optional(),
  is_featured: z.coerce.boolean().default(false),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  entered_at: z.string().min(1, "Entry date is required"),
});

export const articleSchema = z.object({
  type: z.enum(["blog", "research"]),
  title: z.string().trim().min(3, "Title is too short").max(200),
  excerpt: z
    .string()
    .trim()
    .min(10, "Write a short excerpt (10+ characters)")
    .max(500),
  content: z
    .string()
    .trim()
    .min(50, "Content is too short (50+ characters)")
    .max(100_000),
  category: z.string().trim().min(2, "Category is required").max(50),
  // Comma-separated in the form; split into text[] by the action.
  tags: z.string().trim().max(300).optional().default(""),
  reading_minutes: z.coerce
    .number()
    .int()
    .min(1)
    .max(180)
    .optional()
    .or(z.literal("")),
  cover_image_url: z
    .string()
    .trim()
    .url("Must be a full URL")
    .optional()
    .or(z.literal("")),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
});

export type ArticleInput = z.infer<typeof articleSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type TradeInput = z.infer<typeof tradeSchema>;

/** Shared shape returned by all server actions for form state. */
export interface ActionState {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string[]>;
}

export const initialActionState: ActionState = { ok: false, message: "" };
