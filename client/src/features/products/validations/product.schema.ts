import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(3),
  category: z.string().min(2),
  sku: z.string().min(3),
  price: z.number().positive(),
  stock: z.number().nonnegative(),
  status: z.enum(["ACTIVE", "INACTIVE"]),
});

export type ProductSchema = z.infer<typeof productSchema>;