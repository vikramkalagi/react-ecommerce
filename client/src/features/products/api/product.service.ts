import apiClient from "@/api/client";
import type { PaginatedResponse } from "@/api/types";

import { PRODUCT_ENDPOINTS } from "../constants/product-endpoints";
import type {
  Product,
  ProductFormData,
} from "../types/product.types";
import type { ProductQueryParams } from "../types/product-query.types";

export const productService = {
  async getProducts(
    params?: ProductQueryParams
  ): Promise<PaginatedResponse<Product>> {
    const { data } = await apiClient.get(
      PRODUCT_ENDPOINTS.BASE,
      {
        params,
      }
    );

    return data;
  },

  async createProduct(
    product: ProductFormData
  ): Promise<Product> {
    const { data } = await apiClient.post(
      PRODUCT_ENDPOINTS.BASE,
      product
    );

    return data;
  },

  async updateProduct(
    id: string,
    product: ProductFormData
  ): Promise<Product> {
    const { data } = await apiClient.patch(
      `${PRODUCT_ENDPOINTS.BASE}/${id}`,
      product
    );

    return data;
  },

  async deleteProduct(id: string): Promise<void> {
    await apiClient.delete(
      `${PRODUCT_ENDPOINTS.BASE}/${id}`
    );
  },
};