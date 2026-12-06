import { z } from "zod";

// The equipment categories come from the Equipment catalogue documents in
// Sanity. The API route checks the submitted category against them.
export const catalogueRequestSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.email("Enter a valid email address"),
  equipment: z
    .string({ message: "Select an equipment category" })
    .trim()
    .min(1, "Select an equipment category"),
});

export type CatalogueRequestValues = z.infer<typeof catalogueRequestSchema>;
