import AppCard from "@/components/common/AppCard";
import { Typography } from "@mui/material";
import { LineChart } from "@mui/x-charts/LineChart";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

const sales = [1200, 1900, 1500, 2400, 2800, 3200];

const SalesChart = () => {
  return (
    <AppCard sx={{ height: 380 }}>
      <Typography variant="h6" fontWeight={600} mb={2}>
        Sales Overview
      </Typography>
      <LineChart
        height={260}
        xAxis={[
          {
            scaleType: "point",
            data: months,
          },
        ]}
        series={[
          {
            data: sales,
            label: "Sales",
          },
        ]}
      />
    </AppCard>
  );
};

export default SalesChart;
