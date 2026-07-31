import type { CustomerQueryParams } from "../types/customer-query.types";

export const customerQueryKeys = {
  all: ["customers"] as const,

  list: (params?: CustomerQueryParams) =>
    [...customerQueryKeys.all, params] as const,
};