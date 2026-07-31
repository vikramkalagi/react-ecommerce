import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
} from "@mui/material";

import { z } from "zod";

import type { Order, OrderStatus } from "../types/order.types";
import {
  updateOrderStatusSchema,
  type UpdateOrderStatusFormData,
} from "../validation/update-order-status.schema";
import { ORDER_STATUSES } from "../constants/order-status";

type FormData = {
  status: OrderStatus;
};

interface Props {
  open: boolean;
  order: Order | null;
  loading?: boolean;

  onClose: () => void;

  onSubmit: (data: UpdateOrderStatusFormData) => void;
}

export default function UpdateStatusDialog({
  open,
  order,
  loading = false,
  onClose,
  onSubmit,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateOrderStatusFormData>({
    resolver: zodResolver(updateOrderStatusSchema),
  });

  useEffect(() => {
    if (order) {
      reset({
        status: order.status,
      });
    }
  }, [order, reset]);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Update Order Status</DialogTitle>

      <DialogContent sx={{ mt: 2 }}>
        <TextField
          select
          fullWidth
          label="Status"
          error={!!errors.status}
          helperText={errors.status?.message}
          {...register("status")}
        >
          {ORDER_STATUSES.map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </TextField>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>

        <Button
          variant="contained"
          disabled={loading}
          onClick={handleSubmit(onSubmit)}
        >
          {loading ? "Updating..." : "Update"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
