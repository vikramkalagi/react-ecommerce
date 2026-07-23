import { useState } from "react";
import type { Product } from "../types/product.types";

export function useProductDialog() {
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const openCreate = () => {
    setSelectedProduct(null);
    setOpen(true);
  };

  const openEdit = (product: Product) => {
    setSelectedProduct(product);
    setOpen(true);
  };

  const closeDialog = () => {
    setOpen(false);
    setSelectedProduct(null);
  };

  return {
    open,
    selectedProduct,
    openCreate,
    openEdit,
    closeDialog,
  };
}