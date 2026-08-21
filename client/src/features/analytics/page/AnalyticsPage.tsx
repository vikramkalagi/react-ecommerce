import { PageHeader } from "@/components/common";
import { Box } from "@mui/material";
import AnalyticsSummaryCards from "../component/AnalyticsSummaryCards";
import RevenueTrendChart from "../component/RevenueTrendChart";
import OrderStatusChart from "../component/OrderStatusChart";
import TopProductsTable from "../component/TopProductsTable";

const AnalyticsPage = () => {
  return (
    <Box>
      <PageHeader
        title="Analytics"
        subtitle="Analyze business performance and trends"
      />

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        <AnalyticsSummaryCards />
        <RevenueTrendChart />
        <OrderStatusChart />
        <TopProductsTable />
      </Box>
    </Box>
  );
};

export default AnalyticsPage;
