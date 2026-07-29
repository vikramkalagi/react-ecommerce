import { z } from "zod";

export const orderSchema = z.object({
  customerName: z
    .string()
    .min(3, "Customer name must be at least 3 characters"),

  email: z
    .string()
    .email("Please enter a valid email address"),

  items: z
    .number()
    .min(1, "Items must be at least 1"),

  total: z
    .number()
    .min(1, "Total must be greater than 0"),

  status: z.enum([
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
  ]),
});

export type OrderSchema = z.infer<typeof orderSchema>;