import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline } from "@mui/material";

import App from "./App";
import AuthProvider from "./features/auth/context/AuthProvider";
import QueryProvider from "./providers/QueryProvider";
import AppSnackbarProvider from "./providers/SnackbarProvider";
import ErrorBoundary from "./components/common/ErrorBoundary";
import AppThemeProvider from "./theme/ThemeProviders";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <QueryProvider>
        <AuthProvider>
          <AppThemeProvider>
            <CssBaseline />
            <AppSnackbarProvider>
              <ErrorBoundary>
                <App />
              </ErrorBoundary>
            </AppSnackbarProvider>
          </AppThemeProvider>
        </AuthProvider>
      </QueryProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
