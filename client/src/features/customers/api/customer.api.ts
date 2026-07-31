import { customerService } from "./customer.service";

export const customerApi = {
  getCustomers: customerService.getCustomers,
  createCustomer: customerService.createCustomer,
  updateCustomer: customerService.updateCustomer,
  deleteCustomer: customerService.deleteCustomer,
};