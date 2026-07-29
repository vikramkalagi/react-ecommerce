import { customerService } from "../services/customer.services";
import type { CustomerSchema } from "../validation/customer.schema";

export const getCustomers = () =>
  customerService.getCustomers();

export const createCustomer = (
  data: CustomerSchema
) => customerService.createCustomer(data);

export const updateCustomer = ({
  id,
  data,
}: {
  id: string;
  data: CustomerSchema;
}) => customerService.updateCustomer(id, data);

export const deleteCustomer = (
  id: string
) => customerService.deleteCustomer(id);