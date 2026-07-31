import { type GridColDef, type GridSortModel } from "@mui/x-data-grid";

import { DataTable } from "@/components/common/DataTable";
import { formatCurrency, formatDate } from "@/utils/format";

import type { Order } from "../types/order.types";
import OrderStatusChip from "./OrderStatusChip";
import OrderActions from "./OrderActions";

interface Props {
  orders: Order[];

  total: number;
  page: number;
  pageSize: number;

  sortBy?: string;
  sortOrder?: "asc" | "desc";

  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;

  onSortChange: (
    sortBy: string,
    sortOrder: "asc" | "desc"
  ) => void;

  onStatus: (order: Order) => void;
  onDelete: (order: Order) => void;
}

export default function OrderTable({
  orders,
  total,
  page,
  pageSize,
  sortBy,
  sortOrder,
  onPageChange,
  onPageSizeChange,
  onSortChange,
  onStatus,
  onDelete,
}: Props) {
  const columns: GridColDef<Order>[] = [
    {
      field: "orderNumber",
      headerName: "Order #",
      flex: 1.2,
    },
    {
      field: "customer",
      headerName: "Customer",
      flex: 1.5,
      sortable: false,
      valueGetter: (_, row) =>
        `${row.customer.firstName} ${row.customer.lastName}`,
    },
    {
      field: "items",
      headerName: "Items",
      flex: 0.7,
      sortable: false,
      valueGetter: (_, row) => row.items.length,
    },
    {
      field: "totalAmount",
      headerName: "Total",
      flex: 1,
      valueFormatter: (value) => formatCurrency(Number(value)),
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      renderCell: (params) => (
        <OrderStatusChip status={params.row.status} />
      ),
    },
    {
      field: "createdAt",
      headerName: "Created",
      flex: 1,
      valueFormatter: (value) => formatDate(String(value)),
    },
    {
      field: "actions",
      headerName: "Actions",
      sortable: false,
      flex: 1,
      renderCell: (params) => (
        <OrderActions
          onStatus={() => onStatus(params.row)}
          onDelete={() => onDelete(params.row)}
        />
      ),
    },
  ];

  return (
    <DataTable
      rows={orders}
      columns={columns}
      rowCount={total}
      paginationMode="server"
      sortingMode="server"
      paginationModel={{
        page: page - 1,
        pageSize,
      }}
      sortModel={
        sortBy
          ? [
              {
                field: sortBy,
                sort: sortOrder,
              },
            ]
          : []
      }
      onSortModelChange={(model: GridSortModel) => {
        if (!model.length) return;

        onSortChange(model[0].field, model[0].sort ?? "asc");
      }}
      onPaginationModelChange={(model) => {
        if (model.page !== page - 1) {
          onPageChange(model.page + 1);
        }

        if (model.pageSize !== pageSize) {
          onPageSizeChange(model.pageSize);
        }
      }}
      pageSizeOptions={[5, 10, 20]}
      disableRowSelectionOnClick
    />
  );
}