import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { Box, Typography } from "@mui/material";

import AppCard from "@/components/ui/AppCard";

import {
  revenueDistribution,
  revenueColors,
} from "../constants/dashboard.constants";

export default function RevenueChart() {
  return (
    <AppCard
      sx={{
        height: 400,
      }}
    >
      <Typography variant="h6" mb={3}>
        Products Distribution
      </Typography>

      <Box sx={{ width: "100%", height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={revenueDistribution}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={90}
              paddingAngle={3}
              label={({ percent }) => `${(percent! * 100).toFixed(0)}%`}
            >
              {revenueDistribution.map((_, index) => (
                <Cell
                  key={index}
                  fill={revenueColors[index % revenueColors.length]}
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
}
