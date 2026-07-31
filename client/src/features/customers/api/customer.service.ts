import apiClient from "@/api/client";
import type { PaginatedResponse } from "@/api/types";


import type {
  Customer,
  CustomerFormData,
} from "../types/customer.types";

import type { CustomerQueryParams } from "../types/customer-query.types";
import { CUSTOMER_ENDPOINTS } from "../constants/customer-endpoints";

export const customerService = {
  async getCustomers(
    params?: CustomerQueryParams
  ): Promise<PaginatedResponse<Customer>> {
    const { data } = await apiClient.get(
      CUSTOMER_ENDPOINTS.BASE,
      {
        params,
      }
    );

    return data;
  },

  async createCustomer(
    customer: CustomerFormData
  ): Promise<Customer> {
    const { data } = await apiClient.post(
      CUSTOMER_ENDPOINTS.BASE,
      customer
    );

    return data;
  },

  async updateCustomer(
    id: string,
    customer: CustomerFormData
  ): Promise<Customer> {
    const { data } = await apiClient.patch(
      `${CUSTOMER_ENDPOINTS.BASE}/${id}`,
      customer
    );

    return data;
  },

  async deleteCustomer(id: string): Promise<void> {
    await apiClient.delete(
      `${CUSTOMER_ENDPOINTS.BASE}/${id}`
    );
  },

  async getAllCustomers(): Promise<Customer[]> {
  const { data } = await apiClient.get(
    CUSTOMER_ENDPOINTS.BASE,
    {
      params: {
        page: 1,
        limit: 1000,
      },
    }
  );

  return data.data;
}
};