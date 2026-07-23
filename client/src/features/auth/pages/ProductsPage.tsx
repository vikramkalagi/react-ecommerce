import { useMemo, useState } from "react";

import { Box, CircularProgress, Typography } from "@mui/material";

import { useProducts } from "@/features/products/hooks/useProducts";
import PageHeader from "@/components/common/PageHeader";
import AppCard from "@/components/ui/AppCard";
import ProductToolbar from "@/features/products/components/ProductToolbar";
import ProductTable from "@/features/products/components/ProductTable";
import { useProductDialog } from "@/features/products/hooks/useProductDialog";
import { ProductDialog } from "@/features/products/components";
import type { Product } from "@/features/products/types/product.types";
import DeleteProductDialog from "@/features/products/components/DeleteProductDialog";
import { EmptyState } from "@/components/common/DataTable";

export default function ProductsPage() {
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
            <Box display="flex" justifyContent="center" mt={10}>
              <CircularProgress />
            </Box>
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
      <DeleteProductDialog
        open={!!deleteProduct}
        productName={deleteProduct?.name}
        onClose={() => setDeleteProduct(null)}
        onDelete={() => {
          if (!deleteProduct) return;

          remove.mutate(deleteProduct.id, {
            onSuccess: () => {
              setDeleteProduct(null);
            },
          });
        }}
      />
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
                  closeDialog();
                },
              },
            );
          } else {
            create.mutate(data, {
              onSuccess: () => {
                closeDialog();
              },
            });
          }
        }}
      />
    </>
  );
}
