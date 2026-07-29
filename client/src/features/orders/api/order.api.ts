import type { OrderSchema } from "../validation/order.schema";
import { orderService } from "../services/order.service";

export const getOrders = () => orderService.getOrders();

export const createOrder = (data: OrderSchema) =>
  orderService.createOrder(data);

export const updateOrder = ({
  id,
  data,
}: {
  id: string;
  data: OrderSchema;
}) => orderService.updateOrder(id, data);

export const deleteOrder = (id: string) =>
  orderService.deleteOrder(id);