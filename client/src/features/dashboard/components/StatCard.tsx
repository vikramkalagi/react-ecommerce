import { Avatar, CardContent, Stack, Typography } from "@mui/material";

import type { StatCardProps } from "../types/dashboard.types";
import AppCard from "@/components/ui/AppCard";


const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "primary.main",
}: StatCardProps) => {
  return (
    <AppCard
      elevation={0}
      sx={{
        height: "100%",
        border: 1,
        borderColor: "divider",
        transition: (theme) =>
          theme.transitions.create(["transform", "box-shadow"], {
            duration: theme.transitions.duration.shorter,
          }),

        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 3,
        },
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="subtitle2" color="text.secondary">
            {title}
          </Typography>

          <Avatar
            sx={{
              bgcolor: color,
              width: 52,
              height: 52,
            }}
          >
            <Icon />
          </Avatar>
        </Stack>

        <Typography variant="h4" fontWeight={700} gutterBottom>
          {value}
        </Typography>

        {subtitle && (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </AppCard>
  );
};

export default StatCard;
