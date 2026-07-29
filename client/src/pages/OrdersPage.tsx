import { useMemo, useState } from "react";

import AppCard from "@/components/ui/AppCard";

//import DeleteOrderDialog from "@/features/orders/components/DeleteOrderDialog";
import OrderDialog from "@/features/orders/components/OrderDialog";
import OrderTable from "@/features/orders/components/OrderTable";
import OrderToolbar from "@/features/orders/components/OrderToolbar";

import type { Order, OrderStatus } from "@/features/orders/types/order.types";
import { PageHeader } from "@/components/common";
import { useOrders } from "@/features/orders/hooks/useOrders";
import { useToast } from "@/hooks/useToast";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import TableSkeleton from "@/components/common/TableSkeleton";
import { Box } from "@mui/material";
import { EmptyState } from "@/components/common/DataTable";
//import TableSkeleton from "@/components/common/TableSkeleton";

export default function OrdersPage() {
  const toast = useToast();
  const { data: orders = [], isLoading, create, update, remove } = useOrders();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const [open, setOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const [deleteOrder, setDeleteOrder] = useState<Order | null>(null);

  const openCreate = () => {
    setSelectedOrder(null);
    setOpen(true);
  };

  const openEdit = (order: Order) => {
    setSelectedOrder(order);
    setOpen(true);
  };

  const closeDialog = () => {
    setSelectedOrder(null);
    setOpen(false);
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
        order.customerName.toLowerCase().includes(search.toLowerCase()) ||
        order.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || order.status === (status as OrderStatus);

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, status]);

  return (
    <>
      <PageHeader title="Orders" subtitle="Manage customer orders" />

      <AppCard>
        <OrderToolbar
          search={search}
          status={status}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
          onAdd={openCreate}
        />

        {/* <OrderTable
          orders={filteredOrders}
          loading={isLoading}
          onEdit={openEdit}
          onDelete={setDeleteOrder}
        /> */}
        <Box sx={{ height: 550 }}>
          {isLoading ? (
            <TableSkeleton
              rows={10}
              columns="1.1fr 1.5fr 2fr 0.8fr 1fr 1.2fr 1fr 120px"
            />
          ) : filteredOrders.length === 0 ? (
            <EmptyState message="No orders found" />
          ) : (
            <OrderTable
              orders={filteredOrders}
              onEdit={openEdit}
              onDelete={setDeleteOrder}
            />
          )}
        </Box>
      </AppCard>

      <OrderDialog
        open={open}
        order={selectedOrder}
        loading={create.isPending || update.isPending}
        onClose={closeDialog}
        onSubmit={(data) => {
          if (selectedOrder) {
            update.mutate(
              {
                id: selectedOrder.id,
                data,
              },
              {
                onSuccess: () => {
                  toast.success("Order updated successfully");
                  closeDialog();
                },
                onError: () => {
                  toast.error("Failed to update order");
                },
              },
            );
          } else {
            create.mutate(data, {
              onSuccess: () => {
                toast.success("Order created successfully");
                closeDialog();
              },
              onError: () => {
                toast.error("Failed to create order");
              },
            });
          }
        }}
      />

      <ConfirmDialog
        open={!!deleteOrder}
        title="Delete Order"
        message={
          <>
            Are you sure you want to delete order{" "}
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
