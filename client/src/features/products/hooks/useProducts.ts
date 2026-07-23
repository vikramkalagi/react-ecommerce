import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { productApi } from "../api/product.api";

export function useProducts() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["products"],
    queryFn: productApi.getProducts,
  });

  const create = useMutation({
    mutationFn: productApi.createProduct,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["products"],
      }),
  });

  const update = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: Parameters<
        typeof productApi.updateProduct
      >[1];
    }) => productApi.updateProduct(id, data),

    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["products"],
      }),
  });

  const remove = useMutation({
    mutationFn: productApi.deleteProduct,

    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["products"],
      }),
  });

  return {
    ...query,
    create,
    update,
    remove,
  };
}