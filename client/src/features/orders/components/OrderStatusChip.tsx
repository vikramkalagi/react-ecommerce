import { Chip } from "@mui/material";
import type { OrderStatus } from "../types/order.types";

interface Props {
  status: OrderStatus;
}

const statusColor: Record<
  OrderStatus,
  "warning" | "info" | "primary" | "success" | "error"
> = {
  Pending: "warning",
  Processing: "info",
  Shipped: "primary",
  Delivered: "success",
  Cancelled: "error",
};

export default function OrderStatusChip({ status }: Props) {
  return (
    <Chip
      label={status}
      color={statusColor[status]}
      size="small"
      variant="filled"
    />
  );
}