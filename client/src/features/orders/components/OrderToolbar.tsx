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

import type { OrderStatus } from "../types/order.types";

interface Props {
  search: string;
  status: OrderStatus | "";

  onSearchChange: (value: string) => void;
  onStatusChange: (value: OrderStatus | "") => void;

  onAdd: () => void;
}

export default function OrderToolbar({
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
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
      >
        <TextField
          size="small"
          placeholder="Search Order..."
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
          onChange={(e) =>
            onStatusChange(e.target.value as OrderStatus | "")
          }
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="">All Status</MenuItem>

          <MenuItem value="PENDING">Pending</MenuItem>

          <MenuItem value="CONFIRMED">Confirmed</MenuItem>

          <MenuItem value="SHIPPED">Shipped</MenuItem>

          <MenuItem value="DELIVERED">Delivered</MenuItem>

          <MenuItem value="CANCELLED">Cancelled</MenuItem>
        </TextField>
      </Stack>

      <Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onAdd}
        >
          Add Order
        </Button>
      </Box>
    </Stack>
  );
}