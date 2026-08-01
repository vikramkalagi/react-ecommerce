import Grid from "@mui/material/Grid";

import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import BlockOutlinedIcon from "@mui/icons-material/BlockOutlined";

import DashboardCard from "./DashboardCard";

import type { DashboardSummary } from "../types/dashboard.types";

interface Props {
  summary: DashboardSummary;
}

export default function StatCards({ summary }: Props) {
  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <DashboardCard
          title="Products"
          value={summary.totalProducts}
          subtitle={`${summary.activeProducts} Active Products`}
          icon={<Inventory2OutlinedIcon />}
          iconColor="#8E24AA"
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <DashboardCard
          title="Active Products"
          value={summary.activeProducts}
          subtitle="Available Products"
          icon={<CheckCircleOutlineOutlinedIcon />}
          iconColor="#2E7D32"
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <DashboardCard
          title="Low Stock"
          value={summary.lowStockProducts}
          subtitle="Needs Attention"
          icon={<WarningAmberOutlinedIcon />}
          iconColor="#ED6C02"
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <DashboardCard
          title="Out of Stock"
          value={summary.outOfStockProducts}
          subtitle="Restock Required"
          icon={<BlockOutlinedIcon />}
          iconColor="#D32F2F"
        />
      </Grid>
    </Grid>
  );
}