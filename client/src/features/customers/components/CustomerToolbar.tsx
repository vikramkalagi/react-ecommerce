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

interface Props {
  search: string;
  isActive: boolean | "";

  onSearchChange: (value: string) => void;
  onStatusChange: (value: boolean | "") => void;

  onAdd: () => void;
}

export default function CustomerToolbar({
  search,
  isActive,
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
          placeholder="Search Customer..."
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
          value={String(isActive)}
          onChange={(e) => {
            const value = e.target.value;

            onStatusChange(
              value === ""
                ? ""
                : value === "true"
            );
          }}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="true">Active</MenuItem>
          <MenuItem value="false">Inactive</MenuItem>
        </TextField>
      </Stack>

      <Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onAdd}
        >
          Add Customer
        </Button>
      </Box>
    </Stack>
  );
}