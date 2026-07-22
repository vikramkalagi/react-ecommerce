import AppCard from "@/components/common/AppCard";
import {
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

const orders = [
  {
    id: "#1001",
    customer: "John Doe",
    total: "₹2,400",
    status: "Delivered",
  },
  {
    id: "#1002",
    customer: "Emma Watson",
    total: "₹1,280",
    status: "Pending",
  },
  {
    id: "#1003",
    customer: "Alex Brown",
    total: "₹980",
    status: "Cancelled",
  },
];

const RecentOrders = () => {
  return (
    <AppCard>
      <Typography variant="h6" mb={2}>
        Recent Orders
      </Typography>

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>{order.id}</TableCell>

                <TableCell>{order.customer}</TableCell>

                <TableCell>{order.total}</TableCell>

                <TableCell>
                  <Chip
                    label={order.status}
                    color={
                      order.status === "Delivered"
                        ? "success"
                        : order.status === "Pending"
                          ? "warning"
                          : "error"
                    }
                    size="small"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </AppCard>
  );
};

export default RecentOrders;
