import {
  AttachMoney,
  ReceiptLong,
  ShoppingCart,
  TrendingUp,
} from "@mui/icons-material";
import { Box, Grid, Stack, Typography } from "@mui/material";

import AppCard from "@/components/ui/AppCard";

import { analyticsSummary } from "../data/analytics.data";

const AnalyticsSummaryCards = () => {
  const cards = [
    {
      title: "Total Revenue",
      value: `₹${analyticsSummary.totalRevenue.toLocaleString("en-IN")}`,
      icon: <AttachMoney />,
      color: "success.main",
      background: "success.light",
    },
    {
      title: "Total Orders",
      value: analyticsSummary.totalOrders.toLocaleString("en-IN"),
      icon: <ShoppingCart />,
      color: "primary.main",
      background: "primary.light",
    },
    {
      title: "Average Order Value",
      value: `₹${analyticsSummary.averageOrderValue.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      icon: <ReceiptLong />,
      color: "info.main",
      background: "info.light",
    },
    {
      title: "Growth",
      value: `+${analyticsSummary.growth}%`,
      icon: <TrendingUp />,
      color: "success.main",
      background: "success.light",
    },
  ];

  return (
    <Grid container spacing={3}>
      {cards.map((card) => (
        <Grid key={card.title} size={{ xs: 12, sm: 6, md: 3 }}>
          <AppCard>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Box>
                <Typography variant="body2" color="text.secondary">
                  {card.title}
                </Typography>

                <Typography
                  variant="h5"
                  fontWeight={700}
                  sx={{ mt: 1 }}
                >
                  {card.value}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: card.background,
                  color: card.color,
                }}
              >
                {card.icon}
              </Box>
            </Stack>
          </AppCard>
        </Grid>
      ))}
    </Grid>
  );
};

export default AnalyticsSummaryCards;