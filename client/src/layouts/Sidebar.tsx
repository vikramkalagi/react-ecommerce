import {
  Box,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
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

const Sidebar = ({
  open,
  drawerWidth,
  collapsedWidth,
}: SidebarProps) => {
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
          top: 64,
          left: 0,

          height: "calc(100% - 64px)",

          boxSizing: "border-box",

          overflowX: "hidden",

          // Remove default visual appearance
          border: 0,
          borderRadius: 0,
          boxShadow: "none",

          // Keep drawer connected to the page
          backgroundColor: "background.paper",

          transition: (theme) =>
            theme.transitions.create("width", {
              duration: theme.transitions.duration.standard,
            }),
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        {/* Navigation */}
        <List
          disablePadding
          sx={{
            flexGrow: 1,
            pt: 1.5,
            px: 1,
          }}
        >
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
                    minHeight: 44,

                    mb: 0.5,

                    px: open ? 1.5 : 0,

                    borderRadius: 2,

                    justifyContent: open
                      ? "initial"
                      : "center",

                    color: "text.primary",

                    transition: (theme) =>
                      theme.transitions.create(
                        ["background-color", "color"],
                        {
                          duration:
                            theme.transitions.duration.shortest,
                        },
                      ),

                    "&:hover": {
                      backgroundColor: "action.hover",
                    },

                    "&.active": {
                      backgroundColor: "primary.main",
                      color: "primary.contrastText",

                      "& .MuiListItemIcon-root": {
                        color: "inherit",
                      },

                      "&:hover": {
                        backgroundColor: "primary.dark",
                      },
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: open ? 40 : 0,

                      justifyContent: "center",

                      color: item.color,

                      transition: (theme) =>
                        theme.transitions.create("color", {
                          duration:
                            theme.transitions.duration.shortest,
                        }),
                    }}
                  >
                    <Icon fontSize="small" />
                  </ListItemIcon>

                  {open && (
                    <ListItemText
                      primary={item.title}
                      slotProps={{
                        primary: {
                          fontSize: "0.9rem",
                          fontWeight: 500,
                        },
                      }}
                    />
                  )}
                </ListItemButton>
              </Tooltip>
            );
          })}
        </List>

        {/* Logout */}
        <Box sx={{ px: 1, pb: 1 }}>
          <Divider sx={{ mb: 1 }} />

          <Tooltip
            title={!open ? "Logout" : ""}
            placement="right"
            arrow
          >
            <ListItemButton
              onClick={logout}
              sx={{
                minHeight: 44,

                px: open ? 1.5 : 0,

                borderRadius: 2,

                justifyContent: open
                  ? "initial"
                  : "center",

                color: "text.primary",

                "&:hover": {
                  backgroundColor: "error.lighter",
                  color: "error.main",

                  "& .MuiListItemIcon-root": {
                    color: "error.main",
                  },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: open ? 40 : 0,
                  justifyContent: "center",
                  color: "error.main",
                }}
              >
                <LogoutIcon fontSize="small" />
              </ListItemIcon>

              {open && (
                <ListItemText
                  primary="Logout"
                  slotProps={{
                    primary: {
                      fontSize: "0.9rem",
                      fontWeight: 500,
                    },
                  }}
                />
              )}
            </ListItemButton>
          </Tooltip>
        </Box>
      </Box>
    </Drawer>
  );
};

export default Sidebar;