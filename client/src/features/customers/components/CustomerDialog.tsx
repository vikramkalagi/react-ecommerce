import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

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

import type { Customer } from "../types/customer.types";
import {
  customerSchema,
  type CustomerSchema,
} from "../validations/customer.schema";

interface Props {
  open: boolean;
  customer: Customer | null;

  onClose: () => void;

  onSubmit: (data: CustomerSchema) => void;

  loading?: boolean;
}

export default function CustomerDialog({
  open,
  customer,
  onClose,
  onSubmit,
  loading = false,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<CustomerSchema>({
    resolver: zodResolver(customerSchema),
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      isActive: true,
    },
  });

  useEffect(() => {
    if (!open) return;

    if (customer) {
      reset(customer);
    } else {
      reset({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        isActive: true,
      });
    }
  }, [open, customer, reset]);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {customer ? `Edit ${customer.firstName}` : "Add Customer"}
      </DialogTitle>

      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid size={6}>
              <TextField
                autoFocus
                fullWidth
                label="First Name"
                {...register("firstName")}
                error={!!errors.firstName}
                helperText={errors.firstName?.message}
              />
            </Grid>

            <Grid size={6}>
              <TextField
                fullWidth
                label="Last Name"
                {...register("lastName")}
                error={!!errors.lastName}
                helperText={errors.lastName?.message}
              />
            </Grid>

            <Grid size={12}>
              <TextField
                fullWidth
                label="Email"
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            </Grid>

            <Grid size={6}>
              <TextField
                fullWidth
                label="Phone"
                {...register("phone")}
                error={!!errors.phone}
                helperText={errors.phone?.message}
              />
            </Grid>

            <Grid size={6}>
              <TextField
                fullWidth
                label="Address"
                {...register("address")}
                error={!!errors.address}
                helperText={errors.address?.message}
              />
            </Grid>

            <Grid size={12}>
              <TextField
                select
                fullWidth
                label="Status"
                defaultValue="true"
                {...register("isActive", {
                  setValueAs: (value) => value === "true",
                })}
              >
                <MenuItem value="true">ACTIVE</MenuItem>
                <MenuItem value="false">INACTIVE</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>

          <Button type="submit" variant="contained" disabled={loading || !isValid}>
            {loading ? "Saving..." : "Save Customer"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
