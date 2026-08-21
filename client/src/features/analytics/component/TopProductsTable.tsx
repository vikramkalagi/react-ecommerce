import {
  Box,
  LinearProgress,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import AppCard from "@/components/ui/AppCard";

import { productPerformance } from "../data/analytics.data";

const TopProductsTable = () => {
  const maxUnitsSold = Math.max(
    ...productPerformance.map((product) => product.unitsSold),
  );

  return (
    <AppCard>
      <Stack spacing={0.5} sx={{ mb: 3 }}>
        <Typography variant="h6" fontWeight={600}>
          Top Revenue
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Best-performing products based on units sold
        </Typography>
      </Stack>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell align="right">Units Sold</TableCell>
              <TableCell align="right">Revenue</TableCell>
              <TableCell sx={{ width: "25%" }}>
                Performance
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {productPerformance.map((product) => {
              const performance =
                (product.unitsSold / maxUnitsSold) * 100;

              return (
                <TableRow key={product.product}>
                  <TableCell>
                    <Typography fontWeight={600}>
                      {product.product}
                    </Typography>
                  </TableCell>

                  <TableCell align="right">
                    {product.unitsSold.toLocaleString("en-IN")}
                  </TableCell>

                  <TableCell align="right">
                    ₹
                    {product.revenue.toLocaleString("en-IN")}
                  </TableCell>

                  <TableCell>
                    <Box sx={{ width: "100%" }}>
                      <LinearProgress
                        variant="determinate"
                        value={performance}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                        }}
                      />
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </AppCard>
  );
};

export default TopProductsTable;