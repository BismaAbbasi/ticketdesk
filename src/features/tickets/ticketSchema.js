import { z } from "zod";

export const ticketSchema = z.object({
  title: z
 .string()
 .min(1, "Title is required")
.min(5, "Title must be at least 5 characters")
    .max(80, "Title must be 80 characters or less"),
  description: z
    .string()
.min(1, "Description is required")
 .min(10, "Please describe the problem in at least 10 characters"),
priority: z.enum(["low", "medium", "high"], {
    message: "Choose a priority",
  }),
});