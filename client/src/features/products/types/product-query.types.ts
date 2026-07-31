import type { SortOrder } from "@/shared/enums/sort-order";
import type { ProductStatus } from "./product.types";

export interface ProductQueryParams {
  page?: number;
  limit?: number;

  search?: string;
  status?: ProductStatus;

  sortBy?: string;
  sortOrder?: SortOrder;
}