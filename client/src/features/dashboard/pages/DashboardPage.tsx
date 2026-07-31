import Grid from "@mui/material/Grid";

import {
  RecentOrders,
  RevenueChart,
  SalesChart,
  StatCard,
  TopProducts,
} from "@/features/dashboard/components";
import PageHeader from "@/components/ui/PageHeader";
import { Box } from "@mui/material";
import { DASHBOARD_STATS } from "../constants/dashboard.constants";

const DashboardPage = () => {
  return (
    <Box
      sx={{
        maxWidth: 1800,
        mx: "auto",
      }}
    >
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back! Here's what's happening today."
      />

      <Grid container spacing={3}>
        {DASHBOARD_STATS.map((card) => (
          <Grid key={card.id} size={{ xs: 12, md: 6, xl: 3 }}>
            <StatCard
              title={card.title}
              value={card.value}
              subtitle={card.subtitle}
              icon={card.icon}
              color={card.color}
            />
          </Grid>
        ))}

        <Grid size={{ xs: 12, lg: 8 }}>
          <SalesChart />
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <RevenueChart />
        </Grid>

        <Grid size={{ xs: 12, lg: 8 }}>
          <RecentOrders />
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <TopProducts />
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;
