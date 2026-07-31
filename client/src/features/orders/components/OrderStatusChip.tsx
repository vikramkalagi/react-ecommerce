import Chip from "@mui/material/Chip";

import type { OrderStatus } from "../types/order.types";

interface Props {
  status: OrderStatus;
}

const colorMap: Record<
  OrderStatus,
  "warning" | "info" | "success" | "error" | "default"
> = {
  PENDING: "warning",
  PROCESSING: "info",
  SHIPPED: "default",
  DELIVERED: "success",
  CANCELLED: "error",
};

export default function OrderStatusChip({
  status,
}: Props) {
  return (
    <Chip
      label={status}
      color={colorMap[status]}
      size="small"
    />
  );
}