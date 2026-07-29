import { Chip } from "@mui/material";
import type { CustomerStatus } from "../types/customer.types";

interface Props {
  status: CustomerStatus;
}

const statusColor: Record<CustomerStatus, "success" | "default"> = {
  Active: "success",
  Inactive: "default",
};

export default function CustomerStatusChip({ status }: Props) {
  return (
    <Chip
      label={status}
      color={statusColor[status]}
      size="small"
      variant="filled"
    />
  );
}