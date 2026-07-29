import { SnackbarProvider } from "notistack";
import type { PropsWithChildren } from "react";

export default function AppSnackbarProvider({
  children,
}: PropsWithChildren) {
  return (
    <SnackbarProvider
      maxSnack={3}
      autoHideDuration={3000}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      preventDuplicate
    >
      {children}
    </SnackbarProvider>
  );
}