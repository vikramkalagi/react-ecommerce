import { useContext } from "react";

import { ColorModeContext } from "@/theme/ColorModeContext";

export function useColorMode() {
  return useContext(ColorModeContext);
}