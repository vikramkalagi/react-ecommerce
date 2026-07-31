import { z } from "zod";

export const orderItemSchema = z.object({
  productId: z.string().trim().min(1, "Product is required"),

  quantity: z
    .number()
    .int("Quantity must be a whole number")
    .min(1, "Quantity must be at least 1"),
});

export const orderSchema = z.object({
  customerId: z.string().trim().min(1, "Customer is required"),

  items: z.array(orderItemSchema).min(1, "At least one product is required"),
});

export type OrderSchema = z.infer<typeof orderSchema>;
