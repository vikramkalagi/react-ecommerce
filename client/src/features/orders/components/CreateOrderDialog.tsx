import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";

import type { OrderFormData } from "../types/order.types";

import { useCustomers } from "@/features/customers/hooks/useCustomers";
import { useProducts } from "@/features/products/hooks/useProducts";
import { orderSchema } from "../validation/order.schema";

interface Props {
  open: boolean;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (data: OrderFormData) => void;
}

const defaultValues: OrderFormData = {
  customerId: "",
  items: [
    {
      productId: "",
      quantity: 1,
    },
  ],
};

export default function CreateOrderDialog({
  open,
  loading = false,
  onClose,
  onSubmit,
}: Props) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
    mode: "onChange",
    defaultValues,
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const { data: customerResponse } = useCustomers({
    page: 1,
    limit: 100,
  });

  const { data: productResponse } = useProducts({
    page: 1,
    limit: 100,
  });

  const customers = customerResponse?.data ?? [];
  const products = productResponse?.data ?? [];

  useEffect(() => {
    if (open) {
      reset(defaultValues);
    }
  }, [open, reset]);

  const submit = (data: OrderFormData) => {
    onSubmit(data);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <form onSubmit={handleSubmit(submit)}>
        <DialogTitle>Create Order</DialogTitle>

        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12 }}>
              <TextField
                autoFocus
                select
                fullWidth
                label="Customer"
                error={!!errors.customerId}
                helperText={errors.customerId?.message}
                {...register("customerId")}
              >
                {customers.map((customer) => (
                  <MenuItem key={customer.id} value={customer.id}>
                    {customer.firstName} {customer.lastName}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <Typography variant="h6">Products</Typography>

                <Button
                  startIcon={<AddIcon />}
                  variant="contained"
                  onClick={() =>
                    append({
                      productId: "",
                      quantity: 1,
                    })
                  }
                >
                  Add Product
                </Button>
              </Stack>
              {fields.map((field, index) => (
                <Grid
                  key={field.id}
                  size={{ xs: 12 }}
                  sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 2,
                    p: 2,
                    mb: 2,
                  }}
                >
                  <Grid container spacing={2} alignItems="center">
                    <Grid size={{ xs: 12, md: 7 }}>
                      <TextField
                        select
                        fullWidth
                        label="Product"
                        error={!!errors.items?.[index]?.productId}
                        helperText={errors.items?.[index]?.productId?.message}
                        {...register(`items.${index}.productId`)}
                      >
                        {products.map((product) => (
                          <MenuItem key={product.id} value={product.id}>
                            {product.name} ({product.sku})
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>

                    <Grid size={{ xs: 8, md: 3 }}>
                      <TextField
                        fullWidth
                        type="number"
                        label="Quantity"
                        error={!!errors.items?.[index]?.quantity}
                        helperText={errors.items?.[index]?.quantity?.message}
                        {...register(`items.${index}.quantity`, {
                          valueAsNumber: true,
                        })}
                      />
                    </Grid>

                    <Grid
                      size={{ xs: 4, md: 2 }}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      <IconButton
                        color="error"
                        disabled={fields.length === 1}
                        onClick={() => remove(index)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Grid>
                  </Grid>
                </Grid>
              ))}

              {typeof errors.items?.message === "string" && (
                <Grid size={{ xs: 12 }}>
                  <Typography variant="body2" color="error">
                    {errors.items.message}
                  </Typography>
                </Grid>
              )}
            </Grid>
          </Grid>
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
            {loading ? "Creating..." : "Create Order"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
