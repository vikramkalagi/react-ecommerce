import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  MenuItem,
  TextField,
} from "@mui/material";

import {
  orderSchema,
  type OrderSchema,
} from "../validation/order.schema";
import type { Order } from "../types/order.types";

interface Props {
  open: boolean;
  order: Order | null;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (data: OrderSchema) => void;
}

const statuses = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
] as const;

export default function OrderDialog({
  open,
  order,
  loading = false,
  onClose,
  onSubmit,
}: Props) {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<OrderSchema>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      customerName: "",
      email: "",
      items: 1,
      total: 0,
      status: "Pending",
    },
  });

  useEffect(() => {
    if (order) {
      reset({
        customerName: order.customerName,
        email: order.email,
        items: order.items,
        total: order.total,
        status: order.status,
      });
    } else {
      reset({
        customerName: "",
        email: "",
        items: 1,
        total: 0,
        status: "Pending",
      });
    }
  }, [order, reset]);

  const submitHandler = (data: OrderSchema) => {
    onSubmit(data);
     onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {order
          ? `Edit ${order.orderNumber}`
          : "Add Order"}
      </DialogTitle>

      <form onSubmit={handleSubmit(submitHandler)}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Customer Name"
                {...register("customerName")}
                error={!!errors.customerName}
                helperText={errors.customerName?.message}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Email"
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            </Grid>

            <Grid size={{ xs: 6 }}>
              <TextField
                fullWidth
                type="number"
                label="Items"
                {...register("items", {
                  valueAsNumber: true,
                })}
                error={!!errors.items}
                helperText={errors.items?.message}
              />
            </Grid>

            <Grid size={{ xs: 6 }}>
              <TextField
                fullWidth
                type="number"
                label="Total"
                {...register("total", {
                  valueAsNumber: true,
                })}
                error={!!errors.total}
                helperText={errors.total?.message}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                select
                fullWidth
                label="Status"
                defaultValue="Pending"
                {...register("status")}
                error={!!errors.status}
                helperText={errors.status?.message}
              >
                {statuses.map((status) => (
                  <MenuItem
                    key={status}
                    value={status}
                  >
                    {status}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Order"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}