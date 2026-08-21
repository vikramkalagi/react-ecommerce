import { DataGrid, type DataGridProps } from "@mui/x-data-grid";

export default function DataTable(props: DataGridProps) {
  return (
    <DataGrid
      {...props}
      sx={{
        width: "100%",
        minWidth: 0,
        border: 0,

        "& .MuiDataGrid-columnHeaders": {
          backgroundColor: "action.hover",
          borderBottom: "1px solid",
          borderBottomColor: "divider",
        },

        "& .MuiDataGrid-columnHeader": {
          outline: "none !important",
        },

        "& .MuiDataGrid-columnHeaderTitle": {
          fontWeight: 600,
          fontSize: "0.875rem",
        },

        "& .MuiDataGrid-cell": {
          borderBottom: "1px solid",
          borderBottomColor: "divider",
          outline: "none !important",
          fontSize: "0.875rem",
        },

        "& .MuiDataGrid-row:hover": {
          backgroundColor: "action.hover",
        },

        "& .MuiDataGrid-row.Mui-selected": {
          backgroundColor: "action.selected",
        },

        "& .MuiDataGrid-columnSeparator": {
          display: "none",
        },

        "& .MuiDataGrid-footerContainer": {
          borderTop: "1px solid",
          borderTopColor: "divider",
          minHeight: 56,
        },

        "& .MuiDataGrid-cell:focus-within": {
          outline: "none",
        },

        "& .MuiDataGrid-columnHeader:focus-within": {
          outline: "none",
        },
      }}
    />
  );
}