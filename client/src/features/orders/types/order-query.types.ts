import type { OrderStatus } from "./order.types";

export interface OrderQueryParams {
  page: number;
  limit: number;
  search: string;
  status: "" | OrderStatus;
  sortBy: string;
  sortOrder: "asc" | "desc";
}