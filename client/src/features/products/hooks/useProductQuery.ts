import { useState } from "react";


import type { ProductQueryParams } from "../types/product-query.types";
import { SortOrder } from "@/shared/enums/sort-order";
import { useLocalStorage } from "@/constants/useLocalStorage";

export function useProductQuery() {
  const [pageSize, setPageSize] =
    useLocalStorage(
      "products-page-size",
      10,
    );

  const [query, setQuery] =
    useState<ProductQueryParams>({
      page: 1,
      limit: pageSize,
      search: "",
      sortBy: "createdAt",
      sortOrder: SortOrder.DESC,
    });

  const updateQuery = (
    values: Partial<ProductQueryParams>,
  ) => {
    if (values.limit !== undefined) {
      setPageSize(values.limit);
    }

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