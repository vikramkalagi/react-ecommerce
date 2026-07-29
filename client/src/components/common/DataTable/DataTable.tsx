import { DataGrid, type DataGridProps } from "@mui/x-data-grid";

export default function DataTable(props: DataGridProps) {
  return (
    <DataGrid
      disableRowSelectionOnClick
      pageSizeOptions={[5, 10, 20]}
      initialState={{
        pagination: {
          paginationModel: {
            pageSize: 5,
          },
        },
      }}
      sx={{
        border: 0,

        "& .MuiDataGrid-columnHeaders": {
          backgroundColor: "background.paper",
        },

        "& .MuiDataGrid-cell": {
          borderBottomColor: "divider",
        },

        "& .MuiDataGrid-footerContainer": {
          borderTopColor: "divider",
        },
      }}
      {...props}
    />
  );
}
