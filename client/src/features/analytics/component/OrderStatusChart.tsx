import { Box, Stack, Typography, useTheme } from "@mui/material";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import AppCard from "@/components/ui/AppCard";

import { orderStatusData } from "../data/analytics.data";

const OrderStatusChart = () => {
  const theme = useTheme();

  const statusColors: Record<string, string> = {
    Pending: theme.palette.warning.main,
    Processing: theme.palette.info.main,
    Shipped: theme.palette.primary.main,
    Delivered: theme.palette.success.main,
    Cancelled: theme.palette.error.main,
  };

  return (
    <AppCard>
      <Stack spacing={0.5} sx={{ mb: 3 }}>
        <Typography variant="h6" fontWeight={600}>
          Procurement Status
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Distribution of orders by current status
        </Typography>
      </Stack>

      <Box sx={{ width: "100%", height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={orderStatusData}
              dataKey="count"
              nameKey="status"
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={110}
              paddingAngle={2}
              label
            >
              {orderStatusData.map((entry) => (
                <Cell
                  key={entry.status}
                  fill={statusColors[entry.status]}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Box>
    </AppCard>
  );
};

export default OrderStatusChart;