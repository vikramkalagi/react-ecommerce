import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: "dist/stats.html",
      open: true,
      gzipSize: true,
      brotliSize: true,
    }),
  ],

  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Let Rollup decide for application code
          if (!id.includes("node_modules")) {
            return;
          }

          // React
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/")
          ) {
            return "react";
          }

          // MUI DataGrid
          if (id.includes("node_modules/@mui/x-data-grid/")) {
            return "datagrid";
          }

          // MUI Charts
          if (id.includes("node_modules/@mui/x-charts/")) {
            return "charts";
          }

          // MUI + Emotion
          if (
            id.includes("node_modules/@mui/") ||
            id.includes("node_modules/@emotion/")
          ) {
            return "mui";
          }

          // Everything else
          return "vendor";
        },
      },
    },
  },
});