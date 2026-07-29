import type { PaletteMode } from "@mui/material";

export const getPalette = (mode: PaletteMode) => ({
  mode,

  ...(mode === "light"
    ? {
        primary: {
          main: "#1976d2",
        },

        secondary: {
          main: "#9c27b0",
        },

        background: {
          default: "#f5f7fb",
          paper: "#ffffff",
        },

        divider: "#e5e7eb",
      }
    : {
        primary: {
          main: "#60a5fa",
        },

        secondary: {
          main: "#c084fc",
        },

        background: {
          default: "#0f172a",
          paper: "#1e293b",
        },

        divider: "#334155",
      }),
});