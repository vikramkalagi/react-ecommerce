import MenuIcon from "@mui/icons-material/Menu";
import { useColorMode } from "@/hooks/useColorMode";
import Tooltip from "@mui/material/Tooltip";

import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";

import SearchBar from "../components/common/SearchBar";
import UserMenu from "../components/common/UserMenu";
import { DarkModeOutlined, LightModeOutlined } from "@mui/icons-material";
import NotificationMenu from "@/components/common/NotificatonMenu";

interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  const { mode, toggleColorMode } = useColorMode();

  return (
    <AppBar
      elevation={0}
      sx={{
        bgcolor: "background.paper",
        borderBottom: 1,
        borderColor: "divider",
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar
        sx={{
          gap: 2,
        }}
      >
        <IconButton edge="start" onClick={onMenuClick} sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            mr: 4,
          }}
        >
          E-Commerce
        </Typography>

        <SearchBar />

        <Box flexGrow={1} />

       <NotificationMenu />
        <Tooltip
          title={
            mode === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"
          }
        >
          <IconButton
            onClick={toggleColorMode}
            sx={{
              transition: "transform .2s",
              "&:hover": {
                transform: "rotate(180deg)",
              },
            }}
          >
            {mode === "light" ? <DarkModeOutlined /> : <LightModeOutlined />}
          </IconButton>
        </Tooltip>
        <UserMenu />
      </Toolbar>
    </AppBar>
  );
};

export default Header;
