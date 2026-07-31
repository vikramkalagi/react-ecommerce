import { useState } from "react";

import type { Order } from "../types/order.types";

export function useOrderDialog() {
  const [createOpen, setCreateOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const openCreate = () => {
    setSelectedOrder(null);
    setCreateOpen(true);
  };

  const closeCreate = () => {
    setCreateOpen(false);
  };

  const openStatus = (order: Order) => {
    setSelectedOrder(order);
    setStatusOpen(true);
  };

  const closeStatus = () => {
    setSelectedOrder(null);
    setStatusOpen(false);
  };

  return {
    createOpen,
    statusOpen,
    selectedOrder,
    openCreate,
    closeCreate,
    openStatus,
    closeStatus,
  };
}