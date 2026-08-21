import { PageHeader } from "@/components/common";
import AppCard from "@/components/ui/AppCard";
import { Box, Chip, Divider, Grid, Stack, Typography } from "@mui/material";

import {
  Code,
  Dataset,
  Layers,
  Lock,
  Cloud,
  ShoppingCart,
} from "@mui/icons-material";

const AboutPage = () => {
  return (
    <Box>
      <PageHeader
        title="About"
        subtitle="About the E-Commerce Admin Dashboard"
      />

      {/* Product Introduction */}
      <AppCard
        sx={{
          mb: 3,
          p: 4,
        }}
      >
        <Stack spacing={2}>
          <Typography variant="h4" fontWeight={700}>
            E-Commerce Admin Dashboard
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 800 }}
          >
            A modern administration platform for managing products, customers,
            orders, and business operations from a centralized dashboard.
          </Typography>

          <Stack direction="row" spacing={1} flexWrap="wrap">
            <Chip label="Version 1.0.0" />
            <Chip label="React 19" />
            <Chip label="NestJS" />
            <Chip label="TypeScript" />
          </Stack>
        </Stack>
      </AppCard>

      {/* Key Features */}
      <Typography variant="h5" fontWeight={600} sx={{ mb: 2 }}>
        Key Features
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <AppCard>
            <ShoppingCart />

            <Typography variant="h6" sx={{ mt: 2 }}>
              Order Management
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Create, manage, and track customer orders through their complete
              lifecycle.
            </Typography>
          </AppCard>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <AppCard>
            <Layers />

            <Typography variant="h6" sx={{ mt: 2 }}>
              Product Management
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Manage products, pricing, stock, status, searching, sorting, and
              pagination.
            </Typography>
          </AppCard>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <AppCard>
            <Lock />

            <Typography variant="h6" sx={{ mt: 2 }}>
              Secure Authentication
            </Typography>

            <Typography variant="body2" color="text.secondary">
              JWT-based authentication with protected routes and API
              authorization.
            </Typography>
          </AppCard>
        </Grid>
      </Grid>

      {/* Technology Stack */}
      <AppCard sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={600}>
          Technology Stack
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1, mb: 3 }}
        >
          Technologies used to build and deploy the application.
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Code />

              <Box>
                <Typography fontWeight={600}>Frontend</Typography>

                <Typography variant="body2" color="text.secondary">
                  React 19 · TypeScript · Vite
                </Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Layers />

              <Box>
                <Typography fontWeight={600}>UI</Typography>

                <Typography variant="body2" color="text.secondary">
                  Material UI · Recharts
                </Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Dataset />

              <Box>
                <Typography fontWeight={600}>Backend</Typography>

                <Typography variant="body2" color="text.secondary">
                  NestJS · Prisma · PostgreSQL
                </Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Cloud />

              <Box>
                <Typography fontWeight={600}>Deployment</Typography>

                <Typography variant="body2" color="text.secondary">
                  Vercel · Railway · Neon
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </AppCard>

      {/* Architecture */}
      <AppCard>
        <Typography variant="h5" fontWeight={600}>
          Architecture
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1, mb: 3 }}
        >
          The application follows a decoupled full-stack architecture.
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Stack spacing={2}>
          <Typography>
            <strong>Frontend:</strong> React 19 + TypeScript + Vite
          </Typography>

          <Typography>
            <strong>API:</strong> NestJS REST API
          </Typography>

          <Typography>
            <strong>Data Access:</strong> Prisma ORM
          </Typography>

          <Typography>
            <strong>Database:</strong> PostgreSQL
          </Typography>

          <Typography>
            <strong>Authentication:</strong> JWT
          </Typography>

          <Typography>
            <strong>Server State:</strong> TanStack React Query
          </Typography>
        </Stack>
      </AppCard>
    </Box>
  );
};

export default AboutPage;
