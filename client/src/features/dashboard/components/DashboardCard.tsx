import { Avatar, Box, Typography } from "@mui/material";

import AppCard from "@/components/ui/AppCard";

interface DashboardCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: React.ReactNode;
  iconColor: string;
}

export default function DashboardCard({
  title,
  value,
  subtitle,
  icon,
  iconColor,
}: DashboardCardProps) {
  return (
    <AppCard
      sx={{
        height: "100%",
      }}
    >
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="flex-start"
      >
        <Typography variant="body2" color="text.secondary">
          {title}
        </Typography>

        <Avatar
          sx={{
            bgcolor: iconColor,
            width: 48,
            height: 48,
          }}
        >
          {icon}
        </Avatar>
      </Box>

      <Typography variant="h4" fontWeight={700} mt={4}>
        {value}
      </Typography>

      {subtitle && (
        <Typography variant="body2" color="text.secondary" mt={1}>
          {subtitle}
        </Typography>
      )}
    </AppCard>
  );
}
