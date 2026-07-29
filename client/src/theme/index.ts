import { createTheme } from "@mui/material/styles";

import { components } from "./components";
import { getPalette } from "./palette";
import { typography } from "./typography";

export const createAppTheme = (
  mode: "light" | "dark"
) =>
  createTheme({
    palette: getPalette(mode),
    typography,
    components,
  });