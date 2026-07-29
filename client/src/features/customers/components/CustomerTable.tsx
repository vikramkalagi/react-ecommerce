import { Avatar, Stack, Typography } from "@mui/material";
import type { GridColDef } from "@mui/x-data-grid";

import { DataTable } from "@/components/common/DataTable";
import { formatCurrency, formatDate } from "@/utils/format";

import CustomerActions from "./CustomerActions";
import CustomerStatusChip from "./CustomerStatusChip";

import type { Customer } from "../types/customer.types";

interface Props {
  customers: Customer[];
  loading?: boolean;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

export default function CustomerTable({
  customers,
  loading = false,
  onEdit,
  onDelete,
}: Props) {
  const columns: GridColDef<Customer>[] = [
    {
      field: "name",
      headerName: "Customer",
      flex: 1.8,
      minWidth: 220,
      renderCell: ({ row }) => {
        const initials = row.name
          .split(" ")
          .map((word) => word[0])
          .join("")
          .substring(0, 2)
          .toUpperCase();

        return (
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            sx={{ height: "100%" }}
          >
            <Avatar sx={{ width: 36, height: 36 }}>
              {initials}
            </Avatar>

            <Typography
              variant="body2"
              fontWeight={500}
            >
              {row.name}
            </Typography>
          </Stack>
        );
      },
    },

    {
      field: "email",
      headerName: "Email",
      flex: 2,
      minWidth: 220,
    },

    {
      field: "phone",
      headerName: "Phone",
      flex: 1.3,
      minWidth: 150,
    },

    {
      field: "city",
      headerName: "City",
      flex: 1.2,
      minWidth: 120,
    },

    {
      field: "orders",
      headerName: "Orders",
      type: "number",
      flex: 0.8,
      minWidth: 100,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "totalSpent",
      headerName: "Total Spent",
      flex: 1.2,
      minWidth: 150,
      valueFormatter: (value) =>
        formatCurrency(Number(value)),
    },

    {
      field: "status",
      headerName: "Status",
      flex: 1,
      minWidth: 120,
      sortable: false,
      renderCell: ({ row }) => (
        <CustomerStatusChip
          status={row.status}
        />
      ),
    },

    {
      field: "createdAt",
      headerName: "Joined",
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
        <CustomerActions
          onEdit={() => onEdit(row)}
          onDelete={() => onDelete(row)}
        />
      ),
    },
  ];

  return (
    <DataTable
      rows={customers}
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