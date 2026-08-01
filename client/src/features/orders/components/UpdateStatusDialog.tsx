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

import type {
  Order,
  UpdateOrderStatusData,
} from "../types/order.types";
import {
  updateOrderStatusSchema,
  type UpdateOrderStatusFormData,
} from "../validation/update-order-status.schema";
import { ORDER_STATUSES } from "../constants/order-status";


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
    formState: { errors, isValid },
  } = useForm<UpdateOrderStatusData>({
    resolver: zodResolver(updateOrderStatusSchema),
    mode: "onChange",
    defaultValues: {
      status: "PENDING",
    },
  });

  useEffect(() => {
    if (!open) return;

    if (order) {
      reset({
        status: order.status,
      });
    }
  }, [open, order, reset]);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>Update Order Status</DialogTitle>

        <DialogContent sx={{ mt: 2 }}>
          <TextField
            autoFocus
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
            type="submit"
            variant="contained"
            disabled={loading || !isValid}
          >
            {loading ? "Updating..." : "Update"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
