import {
  Box,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Tooltip,
} from "@mui/material";

import LogoutIcon from "@mui/icons-material/Logout";
import { NavLink } from "react-router-dom";

import useAuth from "../features/auth/context/useAuth";
import { navigationItems } from "./navigation";

interface SidebarProps {
  open: boolean;
  drawerWidth: number;
  collapsedWidth: number;
}

const Sidebar = ({ open, drawerWidth, collapsedWidth }: SidebarProps) => {
  const { logout } = useAuth();

  const drawerWidthValue = open ? drawerWidth : collapsedWidth;

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidthValue,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidthValue,
          position: "fixed",
          top: 64, // Header height
          height: "calc(100% - 64px)",
          boxSizing: "border-box",
          overflowX: "hidden",
          transition: (theme) =>
            theme.transitions.create("width", {
              duration: theme.transitions.duration.standard,
            }),
        },
      }}
    >
      <Toolbar />

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <List sx={{ flexGrow: 1 }}>
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <Tooltip
                key={item.path}
                title={!open ? item.title : ""}
                placement="right"
                arrow
              >
                <ListItemButton
                  component={NavLink}
                  to={item.path}
                  sx={{
                    mx: 1,
                    mb: 0.5,
                    borderRadius: 2,

                    "&.active": {
                      bgcolor: "primary.main",
                      color: "common.white",

                      "& .MuiListItemIcon-root": {
                        color: "common.white",
                      },
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: open ? 40 : 0,
                      justifyContent: "center",
                    }}
                  >
                    <Icon />
                  </ListItemIcon>

                  {open && <ListItemText primary={item.title} />}
                </ListItemButton>
              </Tooltip>
            );
          })}
        </List>

        <Divider />

        <Box
          sx={{
            p: 1,
            mt: "auto",
          }}
        >
          <Tooltip title={!open ? "Logout" : ""} placement="right" arrow>
            <ListItemButton
              onClick={logout}
              sx={{
                borderRadius: 2,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: open ? 40 : 0,
                  justifyContent: "center",
                }}
              >
                <LogoutIcon />
              </ListItemIcon>

              {open && <ListItemText primary="Logout" />}
            </ListItemButton>
          </Tooltip>
        </Box>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
