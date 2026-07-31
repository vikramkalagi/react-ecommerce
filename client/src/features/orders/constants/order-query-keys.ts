import type { OrderQueryParams } from "../types/order-query.types";

export const orderQueryKeys = {
  all: ["orders"] as const,

  list: (params?: OrderQueryParams) =>
    [...orderQueryKeys.all, params] as const,
};