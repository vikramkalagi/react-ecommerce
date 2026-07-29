import { useState } from "react";

import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import {
  Badge,
  Box,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Menu,
  Typography,
} from "@mui/material";
import { notifications } from "@/constants/notificaitons";


const NotificationMenu = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  return (
    <>
      <IconButton onClick={handleOpen}>
        <Badge badgeContent={unreadCount} color="error">
          <NotificationsNoneIcon />
        </Badge>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        transformOrigin={{
          horizontal: "right",
          vertical: "top",
        }}
        anchorOrigin={{
          horizontal: "right",
          vertical: "bottom",
        }}
        PaperProps={{
          sx: {
            width: 360,
            maxHeight: 420,
            mt: 1,
            borderRadius: 3,
          },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            px: 2,
            py: 1.5,
            fontWeight: 600,
          }}
        >
          Notifications
        </Typography>

        <Divider />

        {notifications.length === 0 ? (
          <Box
            sx={{
              py: 6,
              px: 3,
              textAlign: "center",
            }}
          >
            <NotificationsNoneIcon
              sx={{
                fontSize: 48,
                color: "text.secondary",
                mb: 2,
              }}
            />

            <Typography variant="subtitle1" fontWeight={600}>
              No Notifications
            </Typography>

            <Typography variant="body2" color="text.secondary">
              You're all caught up.
            </Typography>
          </Box>
        ) : (
          <List disablePadding>
            {notifications.map((notification, index) => (
              <Box key={notification.id}>
                <ListItem
                  sx={{
                    alignItems: "flex-start",
                    py: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      mt: 1,
                      mr: 2,
                      borderRadius: "50%",
                      bgcolor: notification.unread
                        ? "primary.main"
                        : "transparent",
                    }}
                  />

                  <ListItemText
                    primary={
                      <Typography
                        variant="subtitle2"
                        fontWeight={600}
                      >
                        {notification.title}
                      </Typography>
                    }
                    secondary={
                      <>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                        >
                          {notification.message}
                        </Typography>

                        <Typography
                          variant="caption"
                          color="text.disabled"
                        >
                          {notification.time}
                        </Typography>
                      </>
                    }
                  />
                </ListItem>

                {index < notifications.length - 1 && <Divider />}
              </Box>
            ))}
          </List>
        )}
      </Menu>
    </>
  );
};

export default NotificationMenu;