import { useState } from "react";

import { SortOrder } from "@/shared/enums/sort-order";

import type { OrderQueryParams } from "../types/order-query.types";

export function useOrderQuery() {
  const [query, setQuery] = useState<OrderQueryParams>({
    page: 1,
    limit: 10,
    search: "",
    status: "",
    sortBy: "createdAt",
    sortOrder: SortOrder.DESC,
  });

  const updateQuery = (values: Partial<OrderQueryParams>) => {
    setQuery((prev) => ({
      ...prev,
      ...values,
    }));
  };

  return {
    query,
    updateQuery,
  };
}