import SearchIcon from "@mui/icons-material/Search";
import { InputBase, Paper } from "@mui/material";

const SearchBar = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        display: "flex",
        alignItems: "center",
        width: 320,
        maxWidth: "100%",
        px: 2,
        py: 0.5,
        borderRadius: 2,
        bgcolor: "grey.100",
      }}
    >
      <SearchIcon color="action" />

      <InputBase
        placeholder="Search products..."
        sx={{
          ml: 1,
          flex: 1,
        }}
      />
    </Paper>
  );
};

export default SearchBar;
