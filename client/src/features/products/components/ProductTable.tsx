import { type GridColDef } from "@mui/x-data-grid";

import ProductActions from "./ProductActions";

import type { Product } from "../types/product.types";
import ProductStatusChip from "./ProductStatusChip";
import { DataTable } from "@/components/common/DataTable";
import { formatCurrency, formatDate } from "@/utils/format";

interface Props {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export default function ProductTable({ products, onEdit, onDelete }: Props) {
  const columns: GridColDef<Product>[] = [
    {
      field: "name",
      headerName: "Product",
      flex: 1.5,
    },
    {
      field: "category",
      headerName: "Category",
      flex: 1,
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
      pageSizeOptions={[5, 10, 20]}
      initialState={{
        pagination: {
          paginationModel: {
            pageSize: 5,
          },
        },
      }}
      disableRowSelectionOnClick
    />
  );
}
