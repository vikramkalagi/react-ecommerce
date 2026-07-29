import type { GridColDef } from "@mui/x-data-grid";

import { DataTable } from "@/components/common/DataTable";
import { formatCurrency, formatDate } from "@/utils/format";

import OrderActions from "./OrderActions";
import OrderStatusChip from "./OrderStatusChip";
import type { Order } from "../types/order.types";

interface Props {
  orders: Order[];
  loading?: boolean;
  onEdit: (order: Order) => void;
  onDelete: (order: Order) => void;
}

export default function OrderTable({
  orders,
  loading = false,
  onEdit,
  onDelete,
}: Props) {
  const columns: GridColDef<Order>[] = [
    {
      field: "orderNumber",
      headerName: "Order #",
      flex: 1.1,
      minWidth: 120,
    },
    {
      field: "customerName",
      headerName: "Customer",
      flex: 1.5,
      minWidth: 180,
    },
    {
      field: "email",
      headerName: "Email",
      flex: 2,
      minWidth: 220,
    },
    {
      field: "items",
      headerName: "Items",
      type: "number",
      flex: 0.8,
      minWidth: 90,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "total",
      headerName: "Total",
      flex: 1,
      minWidth: 120,
      valueFormatter: (value) =>
        formatCurrency(Number(value)),
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1.2,
      minWidth: 140,
      sortable: false,
      renderCell: ({ row }) => (
        <OrderStatusChip status={row.status} />
      ),
    },
    {
      field: "createdAt",
      headerName: "Created",
      flex: 1,
      minWidth: 120,
      valueFormatter: (value) =>
        formatDate(String(value)),
    },
    {
      field: "actions",
      headerName: "Actions",
      sortable: false,
      filterable: false,
      align: "center",
      headerAlign: "center",
      minWidth: 120,
      renderCell: ({ row }) => (
        <OrderActions
          onEdit={() => onEdit(row)}
          onDelete={() => onDelete(row)}
        />
      ),
    },
  ];

  return (
    <DataTable
      rows={orders}
      columns={columns}
      loading={loading}
      getRowId={(row) => row.id}
      pageSizeOptions={[5, 10, 20]}
      initialState={{
        pagination: {
          paginationModel: {
            page: 0,
            pageSize: 10,
          },
        },
      }}
      disableRowSelectionOnClick
    />
  );
}