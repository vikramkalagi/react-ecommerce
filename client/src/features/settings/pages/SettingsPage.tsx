import { PageHeader } from "@/components/common";
import AppCard from "@/components/ui/AppCard";
import useAuth from "@/features/auth/context/useAuth";
import { useColorMode } from "@/hooks/useColorMode";
import {
  Avatar,
  Box,
  Divider,
  FormControlLabel,
  Stack,
  Switch,
  Typography,
} from "@mui/material";


const SettingsPage = () => {
  const { mode, toggleColorMode } = useColorMode();
  const { user } = useAuth();

  return (
    <Box>
      <PageHeader
        title="Settings"
        subtitle="Manage your account and application preferences"
      />

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        {/* Profile */}
        <AppCard>
          <Typography variant="h6" gutterBottom>
            Profile
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Manage your personal account information.
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ width: 56, height: 56 }}>
              {user?.sub?.charAt(0).toUpperCase()}
            </Avatar>

            <Box>
              <Typography variant="h6">
                {user?.sub}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {user?.email}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  mt: 0.5,
                  fontWeight: 600,
                  textTransform: "capitalize",
                }}
              >
                {user?.role?.toLowerCase()}
              </Typography>
            </Box>
          </Stack>
        </AppCard>

        {/* Appearance */}
        <AppCard>
          <Typography variant="h6" gutterBottom>
            Appearance
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Customize how the application looks and behaves.
          </Typography>

          <Divider sx={{ my: 2 }} />

          <FormControlLabel
            control={
              <Switch
                checked={mode === "dark"}
                onChange={toggleColorMode}
              />
            }
            label="Dark mode"
          />
        </AppCard>

        {/* Notifications */}
        <AppCard>
          <Typography variant="h6" gutterBottom>
            Notifications
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Configure how you receive application notifications.
          </Typography>

          <Divider sx={{ my: 2 }} />

          <FormControlLabel
            control={<Switch defaultChecked />}
            label="Enable notifications"
          />
        </AppCard>

        {/* Security */}
        <AppCard>
          <Typography variant="h6" gutterBottom>
            Security
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Manage your account security and authentication settings.
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="body1">
            Password and session settings will be available here.
          </Typography>
        </AppCard>
      </Box>
    </Box>
  );
};

export default SettingsPage;