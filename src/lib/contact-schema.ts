import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Name is too long."),
  email: z.email("Please enter a valid email address.").max(200),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters.")
    .max(5000, "Message is too long (5000 characters max)."),
  // Honeypot: real users never see or fill this field.
  website: z.string().max(500).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
