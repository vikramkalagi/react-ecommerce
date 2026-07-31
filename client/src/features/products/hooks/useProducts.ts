import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { productApi } from "../api/product.api";

import type { Product, ProductFormData } from "../types/product.types";

import type { ProductQueryParams } from "../types/product-query.types";
import { productQueryKeys } from "../constants/product-query-keys";

interface UpdateProductVariables {
  id: string;
  data: ProductFormData;
}

export function useProducts(params?: ProductQueryParams) {
  const queryClient = useQueryClient();

  const invalidateProducts = () =>
    queryClient.invalidateQueries({
      queryKey: productQueryKeys.all,
    });


  const query = useQuery({
    queryKey: productQueryKeys.list(params),
    queryFn: () => productApi.getProducts(params),
    placeholderData: keepPreviousData,
  });

  const create = useMutation<Product, Error, ProductFormData>({
    mutationFn: productApi.createProduct,
    onSuccess: invalidateProducts,
  });

  const update = useMutation<Product, Error, UpdateProductVariables>({
    mutationFn: ({ id, data }) => productApi.updateProduct(id, data),
    onSuccess: invalidateProducts,
  });

  const remove = useMutation<void, Error, string>({
    mutationFn: productApi.deleteProduct,
    onSuccess: invalidateProducts,
  });

  return {
    ...query,
    create,
    update,
    remove,
  };
}
