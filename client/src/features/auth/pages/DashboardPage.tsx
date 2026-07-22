import Grid from "@mui/material/Grid";

import {
  AttachMoney,
  Inventory2,
  People,
  ShoppingCart,
} from "@mui/icons-material";


import {
  RecentOrders,
  RevenueChart,
  SalesChart,
  StatCard,
  TopProducts,
} from "@/features/dashboard/components";
import PageHeader from "@/components/common/PageHeader";
import { Box } from "@mui/material";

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

      <Grid
        container
        spacing={3}
      >
        <Grid size={{ xs: 12, md: 6, xl: 3 }}>
          <StatCard
            title="Revenue"
            value="₹52,430"
            subtitle="+18% this month"
            icon={AttachMoney}
            color="success.main"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, xl: 3 }}>
          <StatCard
            title="Orders"
            value="1,245"
            subtitle="+8% this month"
            icon={ShoppingCart}
            color="primary.main"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, xl: 3 }}>
          <StatCard
            title="Customers"
            value="2,532"
            subtitle="+15% this month"
            icon={People}
            color="warning.main"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, xl: 3 }}>
          <StatCard
            title="Products"
            value="345"
            subtitle="12 Low Stock"
            icon={Inventory2}
            color="secondary.main"
          />
        </Grid>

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