import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";

import {
  Box,
  Button,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";

import type { ProductStatus } from "../types/product.types";

interface Props {
  search: string;
  status: ProductStatus | "";

  onSearchChange: (value: string) => void;
  onStatusChange: (value: ProductStatus | "") => void;

  onAdd: () => void;
}

export default function ProductToolbar({
  search,
  status,
  onSearchChange,
  onStatusChange,
  onAdd,
}: Props) {
  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      justifyContent="space-between"
      spacing={2}
      mb={2}
    >
      <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
        <TextField
          size="small"
          placeholder="Search Product..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          select
          size="small"
          value={status}
          onChange={(e) => {
            const value = e.target.value;

            onStatusChange(value === "ALL" ? "" : (value as ProductStatus));
          }}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="ALL">All Status</MenuItem>
          <MenuItem value="ACTIVE">Active</MenuItem>
          <MenuItem value="INACTIVE">Inactive</MenuItem>
        </TextField>
      </Stack>

      <Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={onAdd}>
          Add Product
        </Button>
      </Box>
    </Stack>
  );
}
