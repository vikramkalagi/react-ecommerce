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

import type { Product } from "../types/product.types";
import {
  productSchema,
  type ProductSchema,
} from "../validations/product.schema";

interface Props {
  open: boolean;
  product: Product | null;
  onClose: () => void;
  onSubmit: (data: ProductSchema) => void;
  loading?: boolean;
}

export default function ProductDialog({
  open,
  product,
  onClose,
  onSubmit,
  loading = false,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductSchema>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      category: "",
      sku: "",
      price: 0,
      stock: 0,
      status: "ACTIVE",
    },
  });

  useEffect(() => {
    if (product) {
      reset(product);
    } else {
      reset({
        name: "",
        category: "",
        sku: "",
        price: 0,
        stock: 0,
        status: "ACTIVE",
      });
    }
  }, [product, reset]);

  const handleFormSubmit = (data: ProductSchema) => {
    onSubmit(data);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {product ? `Edit "${product.name}"` : "Add Product"}
      </DialogTitle>

      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                fullWidth
                label="Product Name"
                {...register("name")}
                error={!!errors.name}
                helperText={errors.name?.message}
              />
            </Grid>

            <Grid size={6}>
              <TextField
                fullWidth
                label="Category"
                {...register("category")}
                error={!!errors.category}
                helperText={errors.category?.message}
              />
            </Grid>

            <Grid size={6}>
              <TextField
                fullWidth
                label="SKU"
                {...register("sku")}
                error={!!errors.sku}
                helperText={errors.sku?.message}
              />
            </Grid>

            <Grid size={6}>
              <TextField
                fullWidth
                type="number"
                label="Price"
                {...register("price", {
                  valueAsNumber: true,
                })}
                error={!!errors.price}
                helperText={errors.price?.message}
              />
            </Grid>

            <Grid size={6}>
              <TextField
                fullWidth
                type="number"
                label="Stock"
                {...register("stock", {
                  valueAsNumber: true,
                })}
                error={!!errors.stock}
                helperText={errors.stock?.message}
              />
            </Grid>

            <Grid size={12}>
              <TextField
                select
                fullWidth
                label="Status"
                defaultValue="ACTIVE"
                {...register("status")}
              >
                <MenuItem value="ACTIVE">ACTIVE</MenuItem>

                <MenuItem value="INACTIVE">INACTIVE</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>

          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? "Saving..." : "Save Product"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
