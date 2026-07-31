import apiClient from "@/api/client";
import type { PaginatedResponse } from "@/api/types";

import type {
  Order,
  OrderFormData,
  UpdateOrderStatusData,
} from "../types/order.types";

import type { OrderQueryParams } from "../types/order-query.types";
import { ORDER_ENDPOINTS } from "../constants/order-endpoints";

export const orderService = {
  async getOrders(query?: OrderQueryParams): Promise<PaginatedResponse<Order>> {
    const params: Record<string, unknown> = {
      page: query?.page,
      limit: query?.limit,
      sortBy: query?.sortBy,
      sortOrder: query?.sortOrder,
    };

    if (query?.search?.trim()) {
      params.search = query.search.trim();
    }

    if (query?.status) {
      params.status = query.status;
    }

    const { data } = await apiClient.get(ORDER_ENDPOINTS.BASE, {
      params,
    });

    return data;
  },

  async createOrder(order: OrderFormData): Promise<Order> {
    const { data } = await apiClient.post(ORDER_ENDPOINTS.BASE, order);

    return data;
  },

  async updateOrderStatus(id: string, data: UpdateOrderStatusData) {
    const response = await apiClient.patch<Order>(
      `${ORDER_ENDPOINTS.BASE}/${id}/status`,
      data,
    );

    return response.data;
  },

  async deleteOrder(id: string): Promise<void> {
    await apiClient.delete(`${ORDER_ENDPOINTS.BASE}/${id}`);
  },
};
