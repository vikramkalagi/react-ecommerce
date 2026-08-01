import { Box, Grid } from "@mui/material";

import PageHeader from "@/components/ui/PageHeader";
import TableSkeleton from "@/components/common/TableSkeleton";

import { useDashboard } from "../hooks/useDashboard";

import SalesChart from "../components/SalesChart";
import RevenueChart from "../components/RevenueChart";
import RecentOrders from "../components/RecentOrders";
import TopProducts from "../components/TopProducts";
import { StatCards } from "../components";
import { EmptyState } from "@/components/common/DataTable";

export default function DashboardPage() {
  const { data, isLoading } = useDashboard();

  if (isLoading) {
    return (
      <>
        <PageHeader
          title="Dashboard"
          breadcrumbs={[
            {
              label: "Home",
              href: "/",
            },
            {
              label: "Dashboard",
            },
          ]}
        />

        <TableSkeleton rows={10} columns="1fr 1fr 1fr 1fr" />
      </>
    );
  }

  if (!data) {
    return <EmptyState message="Unable to load dashboard" />;
  }

  return (
    <>
      <PageHeader
        title="Dashboard"
        breadcrumbs={[
          {
            label: "Home",
            href: "/",
          },
          {
            label: "Dashboard",
          },
        ]}
      />

      <Box display="flex" flexDirection="column" gap={3}>
        {/* Summary Cards */}
        <StatCards summary={data} />

        {/* Charts */}
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 8 }}>
            <SalesChart />
          </Grid>

          <Grid size={{ xs: 12, lg: 4 }}>
            <RevenueChart />
          </Grid>
        </Grid>

        {/* Tables */}
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 8 }}>
            <RecentOrders />
          </Grid>

          <Grid size={{ xs: 12, lg: 4 }}>
            <TopProducts />
          </Grid>
        </Grid>
      </Box>
    </>
  );
}
