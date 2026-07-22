import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router-dom";
import { useState } from "react";

import Header from "./Header";
import Sidebar from "./Sidebar";

const DRAWER_WIDTH = 260;
const COLLAPSED_DRAWER_WIDTH = 70;

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Header onMenuClick={toggleSidebar} />

      <Sidebar
        open={sidebarOpen}
        drawerWidth={DRAWER_WIDTH}
        collapsedWidth={COLLAPSED_DRAWER_WIDTH}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          px: 2.5,
          py: 3,
        }}
      >
        <Box sx={(theme) => theme.mixins.toolbar} />

        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
