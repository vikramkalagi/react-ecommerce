import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import {
  Button,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";

interface Props {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onAdd: () => void;
}

const statuses = [
  "All",
  "Active",
  "Inactive",
];

export default function CustomerToolbar({
  search,
  status,
  onSearchChange,
  onStatusChange,
  onAdd,
}: Props) {
  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      spacing={2}
      justifyContent="space-between"
      alignItems={{ xs: "stretch", md: "center" }}
      mb={3}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        flex={1}
      >
        <TextField
          placeholder="Search customers..."
          value={search}
          size="small"
          sx={{ minWidth: 280 }}
          onChange={(e) =>
            onSearchChange(e.target.value)
          }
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
          label="Status"
          size="small"
          value={status}
          sx={{ minWidth: 180 }}
          onChange={(e) =>
            onStatusChange(e.target.value)
          }
        >
          {statuses.map((status) => (
            <MenuItem
              key={status}
              value={status}
            >
              {status}
            </MenuItem>
          ))}
        </TextField>
      </Stack>

      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={onAdd}
      >
        Add Customer
      </Button>
    </Stack>
  );
}