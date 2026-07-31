import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type { OrderQueryParams } from "../types/order-query.types";
import type {
  Order,
  OrderFormData,
  UpdateOrderStatusData,
} from "../types/order.types";
import { orderQueryKeys } from "../constants/order-query-keys";
import { orderApi } from "../api/order.api";

interface UpdateOrderStatusVariables {
  id: string;
  data: UpdateOrderStatusData;
}

export function useOrders(params?: OrderQueryParams) {
  const queryClient = useQueryClient();

  const invalidateOrders = () =>
    queryClient.invalidateQueries({
      queryKey: orderQueryKeys.all,
    });

  const query = useQuery({
    queryKey: orderQueryKeys.list(params),
    queryFn: () => orderApi.getOrders(params),
    placeholderData: keepPreviousData,
  });

  const create = useMutation<Order, Error, OrderFormData>({
    mutationFn: orderApi.createOrder,
    onSuccess: invalidateOrders,
  });

  // const update = useMutation<Order, Error, UpdateProductVariables>({
  //   mutationFn: ({ id, data }) => orderApi.updateOrder(id, data),
  //   onSuccess: invalidateOrders,
  // });

  const remove = useMutation<void, Error, string>({
    mutationFn: orderApi.deleteOrder,
    onSuccess: invalidateOrders,
  });

  const updateStatus = useMutation<Order, Error, UpdateOrderStatusVariables>({
    mutationFn: ({ id, data }) => orderApi.updateOrderStatus(id, data),
    onSuccess: invalidateOrders,
  });

  return {
    ...query,
    create,
    updateStatus,
    remove,
  };
}
