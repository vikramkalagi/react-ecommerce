import { useState } from "react";
import { Box } from "@mui/material";

import AppCard from "@/components/ui/AppCard";
import PageHeader from "@/components/ui/PageHeader";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { EmptyState } from "@/components/common/DataTable";
import TableSkeleton from "@/components/common/TableSkeleton";

import { useToast } from "@/hooks/useToast";

import { SortOrder } from "@/shared/enums/sort-order";

import OrderToolbar from "../components/OrderToolbar";
import OrderTable from "../components/OrderTable";
import CreateOrderDialog from "../components/CreateOrderDialog";
import UpdateStatusDialog from "../components/UpdateStatusDialog";

import { useOrders } from "../hooks/useOrders";
import { useOrderDialog } from "../hooks/useOrderDialog";
import { useOrderQuery } from "../hooks/useOrderQuery";

import type { Order } from "../types/order.types";

export default function OrdersPage() {
  const toast = useToast();

  const { createOpen, statusOpen, selectedOrder, openCreate, openStatus, closeCreate, closeStatus } =
    useOrderDialog();

  const { query, updateQuery } = useOrderQuery();

  const { data, isLoading, create, updateStatus, remove } =
    useOrders(query);

  const orders = data?.data ?? [];
  const meta = data?.meta;

  const [deleteOrder, setDeleteOrder] =
    useState<Order | null>(null);

  return (
    <>
      <PageHeader
        title="Orders"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Orders" },
        ]}
      />

      <AppCard>
        <OrderToolbar
          search={query.search ?? ""}
          status={query.status ?? ""}
          onSearchChange={(value) =>
            updateQuery({
              search: value,
              page: 1,
            })
          }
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
            <TableSkeleton
              rows={8}
              columns="1.3fr 1.8fr .8fr 1fr 1fr 1fr 120px"
            />
          ) : orders.length === 0 ? (
            <EmptyState message="No orders found" />
          ) : (
            <OrderTable
              orders={orders}
              total={meta?.total ?? 0}
              page={query.page ?? 1}
              pageSize={query.limit ?? 10}
              sortBy={query.sortBy}
              sortOrder={
                query.sortOrder === SortOrder.ASC
                  ? "asc"
                  : "desc"
              }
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
                    sortOrder === "asc"
                      ? SortOrder.ASC
                      : SortOrder.DESC,
                  page: 1,
                })
              }
              onStatus={openStatus}
              onDelete={setDeleteOrder}
            />
          )}
        </Box>
      </AppCard>

      <CreateOrderDialog
        open={createOpen}
        loading={create.isPending}
        onClose={closeCreate}
        onSubmit={(data) =>
          create.mutate(data, {
            onSuccess: () => {
              toast.success("Order created successfully");
              closeCreate();
            },
            onError: () => {
              toast.error("Failed to create order");
            },
          })
        }
      />

      <UpdateStatusDialog
        open={statusOpen}
        order={selectedOrder}
        loading={updateStatus.isPending}
        onClose={closeStatus}
        onSubmit={(data) => {
          if (!selectedOrder) return;

          updateStatus.mutate(
            {
              id: selectedOrder.id,
              data,
            },
            {
              onSuccess: () => {
                toast.success("Order status updated successfully");
                closeStatus();
              },
              onError: () => {
                toast.error("Failed to update order status");
              },
            }
          );
        }}
      />

      <ConfirmDialog
        open={!!deleteOrder}
        title="Delete Order"
        message={
          <>
            Are you sure you want to delete{" "}
            <strong>{deleteOrder?.orderNumber}</strong>?
          </>
        }
        confirmText="Delete"
        confirmColor="error"
        loading={remove.isPending}
        onClose={() => setDeleteOrder(null)}
        onConfirm={() => {
          if (!deleteOrder) return;

          remove.mutate(deleteOrder.id, {
            onSuccess: () => {
              toast.success("Order deleted successfully");
              setDeleteOrder(null);
            },
            onError: () => {
              toast.error("Failed to delete order");
            },
          });
        }}
      />
    </>
  );
}