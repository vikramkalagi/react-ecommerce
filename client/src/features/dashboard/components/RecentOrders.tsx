import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import AppCard from "@/components/ui/AppCard";

import { formatCurrency, formatDate } from "@/utils/format";

import OrderStatusChip from "@/features/orders/components/OrderStatusChip";

import { recentOrders } from "../constants/dashboard.constants";

export default function RecentOrders() {
  return (
    <AppCard sx={{ height: "100%" }}>
      <Typography variant="h6" mb={2}>
        Recent Orders
      </Typography>

      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Order</TableCell>
            <TableCell>Customer</TableCell>
            <TableCell>Total</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Date</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {recentOrders.map((order) => (
            <TableRow key={order.id}>
              <TableCell>{order.id}</TableCell>

              <TableCell>{order.customer}</TableCell>

              <TableCell>
                {formatCurrency(order.amount)}
              </TableCell>

              <TableCell>
                <OrderStatusChip
                  status={order.status}
                />
              </TableCell>

              <TableCell>
                {formatDate(order.date)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </AppCard>
  );
}