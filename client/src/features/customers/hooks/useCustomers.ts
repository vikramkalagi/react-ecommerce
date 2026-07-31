import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { customerApi } from "../api/customer.api";

import type {
  Customer,
  CustomerFormData,
} from "../types/customer.types";

import type { CustomerQueryParams } from "../types/customer-query.types";
import { customerQueryKeys } from "../constants/customerQueryKeys";


interface UpdateCustomerVariables {
  id: string;
  data: CustomerFormData;
}

export function useCustomers(params?: CustomerQueryParams) {
  const queryClient = useQueryClient();

  const invalidateCustomers = () =>
    queryClient.invalidateQueries({
      queryKey: customerQueryKeys.all,
    });

  const query = useQuery({
    queryKey: customerQueryKeys.list(params),
    queryFn: () => customerApi.getCustomers(params),
    placeholderData: keepPreviousData,
  });

  const create = useMutation<Customer, Error, CustomerFormData>({
    mutationFn: customerApi.createCustomer,
    onSuccess: invalidateCustomers,
  });

  const update = useMutation<Customer, Error, UpdateCustomerVariables>({
    mutationFn: ({ id, data }) =>
      customerApi.updateCustomer(id, data),
    onSuccess: invalidateCustomers,
  });

  const remove = useMutation<void, Error, string>({
    mutationFn: customerApi.deleteCustomer,
    onSuccess: invalidateCustomers,
  });

  return {
    ...query,
    create,
    update,
    remove,
  };
}