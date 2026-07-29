import { z } from "zod";

export const customerSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters"),

  email: z
    .string()
    .email("Please enter a valid email"),

  phone: z
    .string()
    .min(10, "Phone number is required"),

  city: z
    .string()
    .min(2, "City is required"),

  orders: z
    .number()
    .min(0),

  totalSpent: z
    .number()
    .min(0),

  status: z.enum([
    "Active",
    "Inactive",
  ]),
});

export type CustomerSchema = z.infer<typeof customerSchema>;