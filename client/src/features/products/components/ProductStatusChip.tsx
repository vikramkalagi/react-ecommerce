import Chip from "@mui/material/Chip";
import type { ProductStatus } from "../types/product.types";

interface Props {
  status: ProductStatus;
}

export default function ProductStatusChip({ status }: Props) {
  return (
    <Chip
      label={status}
      color={status === "ACTIVE" ? "success" : "default"}
      size="small"
      variant="filled"
    />
  );
}