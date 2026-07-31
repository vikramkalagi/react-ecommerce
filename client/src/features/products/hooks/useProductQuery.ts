import { useState } from "react";

import type { ProductQueryParams } from "../types/product-query.types";
import { SortOrder } from "@/shared/enums/sort-order";

export function useProductQuery() {
  const [query, setQuery] = useState<ProductQueryParams>({
    page: 1,
    limit: 10,
    search: "",
    sortBy: "createdAt",
    sortOrder: SortOrder.DESC,
  });
  const updateQuery = (values: Partial<ProductQueryParams>) => {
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
