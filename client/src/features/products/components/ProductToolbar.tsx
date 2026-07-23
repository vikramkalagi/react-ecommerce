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
  category: string;

  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;

  onAdd: () => void;
}

export default function ProductToolbar({
  search,
  category,
  onSearchChange,
  onCategoryChange,
  onAdd,
}: Props) {
  return (
    <Stack
      direction={{
        xs: "column",
        md: "row",
      }}
      justifyContent="space-between"
      spacing={2}
      mb={2}
    >
      <Stack
        direction={{
          xs: "column",
          md: "row",
        }}
        spacing={2}
      >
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
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="">All Categories</MenuItem>
          <MenuItem value="Mobiles">Mobiles</MenuItem>
          <MenuItem value="Accessories">Accessories</MenuItem>
          <MenuItem value="Laptops">Laptops</MenuItem>
        </TextField>
      </Stack>

      <Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onAdd}
        >
          Add Product
        </Button>
      </Box>
    </Stack>
  );
}