import { Box, Stack, Typography, useTheme } from "@mui/material";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { revenueData } from "../data/analytics.data";
import AppCard from "@/components/ui/AppCard";

const RevenueTrendChart = () => {
  const theme = useTheme();
  return (
    <AppCard>
      <Stack spacing={0.5} sx={{ mb: 3 }}>
        <Typography variant="h6" fontWeight={600}>
          Revenue & Orders
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Monthly revenue and order performance
        </Typography>
      </Stack>

      <Box sx={{ width: "100%", height: 350 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={revenueData}
            margin={{
              top: 10,
              right: 20,
              left: 10,
              bottom: 10,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis dataKey="month" tickLine={false} axisLine={false} />

            <YAxis
              yAxisId="revenue"
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) =>
                `₹${Number(value).toLocaleString("en-IN")}`
              }
            />

            <YAxis
              yAxisId="orders"
              orientation="right"
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              formatter={(value, name) => {
                if (name === "Revenue") {
                  return [`₹${Number(value).toLocaleString("en-IN")}`, name];
                }

                return [value, name];
              }}
            />

            <Legend />

            <Line
              yAxisId="revenue"
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke={theme.palette.success.main}
              strokeWidth={3}
              dot={false}
            />

            <Line
              yAxisId="orders"
              type="monotone"
              dataKey="orders"
              name="Orders"
              stroke={theme.palette.primary.main}
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </AppCard>
  );
};

export default RevenueTrendChart;
