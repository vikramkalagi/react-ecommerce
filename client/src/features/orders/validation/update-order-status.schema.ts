import { z } from "zod";
import { ORDER_STATUSES } from "../constants/order-status";

export const updateOrderStatusSchema = z.object({
  status: z.enum(ORDER_STATUSES),
});

export type UpdateOrderStatusFormData = z.infer<
  typeof updateOrderStatusSchema
>;