import {
  CssBaseline,
  ThemeProvider,
} from "@mui/material";
import {
  useMemo,
  useState,
} from "react";

import type { ReactNode } from "react";

import { createAppTheme } from "./index";
import { ColorModeContext } from "./ColorModeContext";

interface Props {
  children: ReactNode;
}

export default function AppThemeProvider({
  children,
}: Props) {
  const [mode, setMode] = useState<"light" | "dark">(
    () =>
      (localStorage.getItem("theme") as
        | "light"
        | "dark") ?? "light"
  );

  const toggleColorMode = () => {
    setMode((prev) => {
      const next =
        prev === "light"
          ? "dark"
          : "light";

      localStorage.setItem("theme", next);

      return next;
    });
  };

  const theme = useMemo(
    () => createAppTheme(mode),
    [mode]
  );

  return (
    <ColorModeContext.Provider
      value={{
        mode,
        toggleColorMode,
      }}
    >
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}