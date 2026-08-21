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

        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "divider",

        transition: "background-color 0.2s, border-color 0.2s",

        "&:focus-within": {
          borderColor: "primary.main",
        },
      }}
    >
      <SearchIcon
        sx={{
          color: "text.secondary",
        }}
      />

      <InputBase
        placeholder="Search products..."
        sx={{
          ml: 1,
          flex: 1,

          color: "text.primary",

          "& input::placeholder": {
            color: "text.secondary",
            opacity: 1,
          },
        }}
      />
    </Paper>
  );
};

export default SearchBar;