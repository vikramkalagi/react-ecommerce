import { useMemo, useState } from "react";

import { Box } from "@mui/material";

import AppCard from "@/components/ui/AppCard";
import PageHeader from "@/components/ui/PageHeader";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { EmptyState } from "@/components/common/DataTable";
import { useToast } from "@/hooks/useToast";

import ProductDialog from "@/features/products/components/ProductDialog";
import ProductTable from "@/features/products/components/ProductTable";
import ProductToolbar from "@/features/products/components/ProductToolbar";
import { useProductDialog } from "@/features/products/hooks/useProductDialog";
import { useProducts } from "@/features/products/hooks/useProducts";

import type { Product } from "@/features/products/types/product.types";
import TableSkeleton from "@/components/common/TableSkeleton";

export default function ProductsPage() {
  const toast = useToast();

  const { data = [], isLoading, create, update, remove } = useProducts();

  const { open, selectedProduct, openCreate, openEdit, closeDialog } =
    useProductDialog();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    return data.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory = !category || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [data, search, category]);

  return (
    <>
      <PageHeader
        title="Products"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <AppCard>
        <ProductToolbar
          search={search}
          category={category}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onAdd={openCreate}
        />

        <Box sx={{ height: 550 }}>
          {isLoading ? (
            <TableSkeleton rows={8} columns="2fr 1.2fr 1fr 1fr 120px" />
          ) : filteredProducts.length === 0 ? (
            <EmptyState message="No products found" />
          ) : (
            <ProductTable
              products={filteredProducts}
              onEdit={openEdit}
              onDelete={(product) => setDeleteProduct(product)}
            />
          )}
        </Box>
      </AppCard>

      {/* Add / Edit Product */}
      <ProductDialog
        open={open}
        product={selectedProduct}
        loading={create.isPending || update.isPending}
        onClose={closeDialog}
        onSubmit={(data) => {
          if (selectedProduct) {
            update.mutate(
              {
                id: selectedProduct.id,
                data,
              },
              {
                onSuccess: () => {
                  toast.success("Product updated successfully");
                  closeDialog();
                },
                onError: () => {
                  toast.error("Failed to update product");
                },
              },
            );
          } else {
            create.mutate(data, {
              onSuccess: () => {
                toast.success("Product created successfully");
                closeDialog();
              },
              onError: () => {
                toast.error("Failed to create product");
              },
            });
          }
        }}
      />

      {/* Delete Product */}
      <ConfirmDialog
        open={!!deleteProduct}
        title="Delete Product"
        message={
          <>
            Are you sure you want to delete{" "}
            <strong>{deleteProduct?.name}</strong>?
          </>
        }
        confirmText="Delete"
        confirmColor="error"
        loading={remove.isPending}
        onClose={() => setDeleteProduct(null)}
        onConfirm={() => {
          if (!deleteProduct) return;

          remove.mutate(deleteProduct.id, {
            onSuccess: () => {
              toast.success("Product deleted successfully");
              setDeleteProduct(null);
            },
            onError: () => {
              toast.error("Failed to delete product");
            },
          });
        }}
      />
    </>
  );
}
