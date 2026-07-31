import { type GridColDef, type GridSortModel } from "@mui/x-data-grid";

import ProductActions from "./ProductActions";

import type { Product } from "../types/product.types";
import ProductStatusChip from "./ProductStatusChip";
import { DataTable } from "@/components/common/DataTable";
import { formatCurrency, formatDate } from "@/utils/format";

interface Props {
  products: Product[];

  total: number;
  page: number;
  pageSize: number;

  sortBy?: string;
  sortOrder?: "asc" | "desc";

  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;

  onSortChange: (sortBy: string, sortOrder: "asc" | "desc") => void;

  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export default function ProductTable({
  total,
  page,
  pageSize,
  products,
  onPageChange,
  onPageSizeChange,
  onEdit,
  onDelete,
  sortBy,
  sortOrder,
  onSortChange,
}: Props) {
  const columns: GridColDef<Product>[] = [
    {
      field: "name",
      headerName: "Product",
      flex: 1.5,
    },
    {
      field: "sku",
      headerName: "SKU",
      flex: 1,
    },
    {
      field: "createdAt",
      headerName: "Created",
      flex: 1,
      valueFormatter: (value) => formatDate(String(value)),
    },
    {
      field: "price",
      headerName: "Price",
      flex: 1,
      valueFormatter: (value) => formatCurrency(Number(value)),
    },
    {
      field: "stock",
      headerName: "Stock",
      flex: 0.7,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      sortable: false,
      renderCell: (params) => <ProductStatusChip status={params.row.status} />,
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
      rows={products}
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
