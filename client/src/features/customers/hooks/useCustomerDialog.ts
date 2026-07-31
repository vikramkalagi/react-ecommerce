import { useState } from "react";

import type { Customer } from "../types/customer.types";

export function useCustomerDialog() {
  const [open, setOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] =
    useState<Customer | null>(null);

  const openCreate = () => {
    setSelectedCustomer(null);
    setOpen(true);
  };

  const openEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    setSelectedCustomer(null);
  };

  return {
    open,
    selectedCustomer,
    openCreate,
    openEdit,
    close,
  };
}