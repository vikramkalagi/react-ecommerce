import { useEffect } from "react";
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
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  customerSchema,
  type CustomerSchema,
} from "../validation/customer.schema";
import type { Customer } from "../types/customer.types";

interface Props {
  open: boolean;
  customer?: Customer | null;
  onClose: () => void;
  onSubmit: (data: CustomerSchema) => void;
  loading?: boolean;
}

const defaultValues: CustomerSchema = {
  name: "",
  email: "",
  phone: "",
  city: "",
  orders: 0,
  totalSpent: 0,
  status: "Active",
};

export default function CustomerDialog({
  open,
  customer,
  onClose,
  onSubmit,
  loading = false,
}: Props) {
  const {
    control,
    handleSubmit,
    reset,
  } = useForm<CustomerSchema>({
    resolver: zodResolver(customerSchema),
    defaultValues,
  });

  useEffect(() => {
    if (customer) {
      reset({
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        city: customer.city,
        orders: customer.orders,
        totalSpent: customer.totalSpent,
        status: customer.status,
      });
    } else {
      reset(defaultValues);
    }
  }, [customer, reset]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {customer ? "Edit Customer" : "Add Customer"}
      </DialogTitle>

      <DialogContent>
        <Grid container spacing={2} mt={0.5}>
          {[
            { name: "name", label: "Name" },
            { name: "email", label: "Email" },
            { name: "phone", label: "Phone" },
            { name: "city", label: "City" },
          ].map((field) => (
            <Grid size={{ xs: 12, sm: 6 }} key={field.name}>
              <Controller
                name={field.name as keyof CustomerSchema}
                control={control}
                render={({ field: input, fieldState }) => (
                  <TextField
                    {...input}
                    fullWidth
                    label={field.label}
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                  />
                )}
              />
            </Grid>
          ))}

          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              name="orders"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  type="number"
                  fullWidth
                  label="Orders"
                  value={field.value}
                  onChange={(e) =>
                    field.onChange(Number(e.target.value))
                  }
                  error={!!fieldState.error}
                  helperText={fieldState.error?.message}
                />
              )}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              name="totalSpent"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  type="number"
                  fullWidth
                  label="Total Spent"
                  value={field.value}
                  onChange={(e) =>
                    field.onChange(Number(e.target.value))
                  }
                  error={!!fieldState.error}
                  helperText={fieldState.error?.message}
                />
              )}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  fullWidth
                  label="Status"
                >
                  <MenuItem value="Active">
                    Active
                  </MenuItem>
                  <MenuItem value="Inactive">
                    Inactive
                  </MenuItem>
                </TextField>
              )}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit(onSubmit)}
          disabled={loading}
        >
          {customer ? "Update" : "Create"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}