import { useState } from "react";

import type { CustomerQueryParams } from "../types/customer-query.types";

export function useCustomerQuery() {
  const [query, setQuery] = useState<CustomerQueryParams>({
    page: 1,
    limit: 10,
    search: "",
    sortBy: "createdAt",
    sortOrder: "desc",
  });

  const updateQuery = (
    updates: Partial<CustomerQueryParams>
  ) => {
    setQuery((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  return {
    query,
    updateQuery,
  };
}