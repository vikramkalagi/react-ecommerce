import { type GridColDef, type GridSortModel } from "@mui/x-data-grid";

import { Chip } from "@mui/material";

import { DataTable } from "@/components/common/DataTable";
import { formatDate } from "@/utils/format";

import ProductActions from "@/features/products/components/ProductActions";

import type { Customer } from "../types/customer.types";

interface Props {
  customers: Customer[];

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

  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

export default function CustomerTable({
  customers,
  total,
  page,
  pageSize,
  sortBy,
  sortOrder,
  onPageChange,
  onPageSizeChange,
  onSortChange,
  onEdit,
  onDelete,
}: Props) {
  const columns: GridColDef<Customer>[] = [
    {
      field: "firstName",
      headerName: "First Name",
      flex: 1,
    },
    {
      field: "lastName",
      headerName: "Last Name",
      flex: 1,
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1.5,
    },
    {
      field: "phone",
      headerName: "Phone",
      flex: 1,
    },
    {
      field: "createdAt",
      headerName: "Created",
      flex: 1,
      valueFormatter: (value) =>
        formatDate(String(value)),
    },
    {
      field: "isActive",
      headerName: "Status",
      sortable: false,
      flex: 1,
      renderCell: (params) => (
        <Chip
          label={params.row.isActive ? "ACTIVE" : "INACTIVE"}
          color={params.row.isActive ? "success" : "default"}
          size="small"
        />
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      sortable: false,
      flex: 1,
      renderCell: (params) => (
        <ProductActions
          onEdit={() => onEdit(params.row)}
          onDelete={() => onDelete(params.row)}
        />
      ),
    },
  ];

  return (
    <DataTable
      rows={customers}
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