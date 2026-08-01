import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Box, Typography } from "@mui/material";

import AppCard from "@/components/ui/AppCard";

import { monthlySales } from "../constants/dashboard.constants";

export default function SalesChart() {
  {
    console.log("monthlySales", monthlySales);
  }
  return (
    <AppCard
      sx={{
        height: 400,
      }}
    >
      <Typography variant="h6" mb={3}>
        Monthly Sales
      </Typography>

      <Box sx={{ width: "100%", height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={monthlySales}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => [`₹${value}`, "Sales"]} />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#1976d2"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </AppCard>
  );
}
