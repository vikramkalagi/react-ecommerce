import { Box } from "@mui/material";

import AppCard from "@/components/ui/AppCard";
import PageHeader from "@/components/ui/PageHeader";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { EmptyState } from "@/components/common/DataTable";
import TableSkeleton from "@/components/common/TableSkeleton";

import { useToast } from "@/hooks/useToast";

import ProductDialog from "@/features/products/components/ProductDialog";
import ProductTable from "@/features/products/components/ProductTable";
import ProductToolbar from "@/features/products/components/ProductToolbar";

import { useProductDialog } from "@/features/products/hooks/useProductDialog";
import { useProducts } from "@/features/products/hooks/useProducts";

import type { Product } from "@/features/products/types/product.types";
import { useProductQuery } from "../hooks/useProductQuery";
import { SortOrder } from "@/shared/enums/sort-order";
import { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";

export default function ProductsPage() {
  const toast = useToast();

  const { open, selectedProduct, openCreate, openEdit, closeDialog } =
    useProductDialog();

  const { query, updateQuery } = useProductQuery();

  const [search, setSearch] = useState(query.search ?? "");

  const debouncedSearch = useDebounce(search, 500);

  const { data, isLoading, create, update, remove } = useProducts(query);

  const products = data?.data ?? [];
  const meta = data?.meta;
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);

  useEffect(() => {
    updateQuery({
      search: debouncedSearch,
      page: 1,
    });
  }, [debouncedSearch]);
  return (
    <>
      <PageHeader
        title="Products"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <AppCard>
        <ProductToolbar
          search={search}
          status={query.status ?? ""}
          onSearchChange={setSearch}
          onStatusChange={(status) =>
            updateQuery({
              status: status || undefined,
              page: 1,
            })
          }
          onAdd={openCreate}
        />

        <Box sx={{ height: 550 }}>
          {isLoading ? (
            <TableSkeleton rows={8} columns="2fr 1.2fr 1fr 1fr 120px" />
          ) : products.length === 0 ? (
            <EmptyState message="No products found" />
          ) : (
            <ProductTable
              products={products}
              total={meta?.total ?? 0}
              page={query.page ?? 1}
              pageSize={query.limit ?? 10}
              sortBy={query.sortBy}
              sortOrder={query.sortOrder === SortOrder.ASC ? "asc" : "desc"}
              onPageChange={(page) =>
                updateQuery({
                  page,
                })
              }
              onPageSizeChange={(limit) =>
                updateQuery({
                  limit,
                  page: 1,
                })
              }
              onSortChange={(sortBy, sortOrder) =>
                updateQuery({
                  sortBy,
                  sortOrder:
                    sortOrder === "asc" ? SortOrder.ASC : SortOrder.DESC,
                  page: 1,
                })
              }
              onEdit={openEdit}
              onDelete={setDeleteProduct}
            />
          )}
        </Box>
      </AppCard>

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
