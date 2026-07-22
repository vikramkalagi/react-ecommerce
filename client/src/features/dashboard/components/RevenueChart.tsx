import AppCard from "@/components/common/AppCard";
import { Typography } from "@mui/material";
import { PieChart } from "@mui/x-charts/PieChart";

const RevenueChart = () => {
  return (
    <AppCard sx={{ height: 380 }}>
      <Typography variant="h6" fontWeight={600} mb={2}>
        Revenue Sources
      </Typography>
      <PieChart
        height={300}
        series={[
          {
            data: [
              { id: 0, value: 45, label: "Online" },
              { id: 1, value: 35, label: "Retail" },
              { id: 2, value: 20, label: "Wholesale" },
            ],
          },
        ]}
      />
    </AppCard>
  );
};

export default RevenueChart;
