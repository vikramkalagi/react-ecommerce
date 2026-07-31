import type { UpdateOrderStatusData } from "../types/order.types";
import { orderService } from "./order.service";

export const orderApi = {
  getOrders: orderService.getOrders,

  createOrder: orderService.createOrder,

  updateOrderStatus: (
    id: string,
    data: UpdateOrderStatusData
) =>
    orderService.updateOrderStatus(id, data),

  deleteOrder: orderService.deleteOrder,
};