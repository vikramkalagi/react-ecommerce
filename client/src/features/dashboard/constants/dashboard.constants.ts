import {
  AttachMoney,
  Inventory2,
  People,
  ShoppingCart,
} from "@mui/icons-material";
import type { OrderStatus } from "@/features/orders/types/order.types";

export const DASHBOARD_STATS = [
  {
    id: "revenue",
    title: "Revenue",
    value: "₹52,430",
    subtitle: "+18% this month",
    icon: AttachMoney,
    color: "success.main",
  },
  {
    id: "orders",
    title: "Orders",
    value: "1,245",
    subtitle: "+8% this month",
    icon: ShoppingCart,
    color: "primary.main",
  },
  {
    id: "customers",
    title: "Customers",
    value: "2,532",
    subtitle: "+15% this month",
    icon: People,
    color: "warning.main",
  },
  {
    id: "products",
    title: "Products",
    value: "345",
    subtitle: "12 Low Stock",
    icon: Inventory2,
    color: "secondary.main",
  },
];

export const monthlySales = [
  { month: "Jan", sales: 1200 },
  { month: "Feb", sales: 1800 },
  { month: "Mar", sales: 1600 },
  { month: "Apr", sales: 2500 },
  { month: "May", sales: 2200 },
  { month: "Jun", sales: 3100 },
  { month: "Jul", sales: 2800 },
];

export const revenueDistribution = [
  {
    name: "Online",
    value: 45,
  },
  {
    name: "Retail",
    value: 35,
  },
  {
    name: "Wholesale",
    value: 20,
  },
];

export const revenueColors = ["#1976d2", "#2e7d32", "#ed6c02"];

export const recentOrders: {
  id: string;
  customer: string;
  amount: number;
  status: OrderStatus;
  date: string;
}[] = [
  {
    id: "#1001",
    customer: "Vikram Kalagi",
    amount: 2450,
    status: "DELIVERED",
    date: "2026-07-28",
  },
  {
    id: "#1002",
    customer: "Steve Smith",
    amount: 1800,
    status: "PROCESSING",
    date: "2026-07-29",
  },
  {
    id: "#1003",
    customer: "Alice Johnson",
    amount: 5200,
    status: "PENDING",
    date: "2026-07-30",
  },
  {
    id: "#1004",
    customer: "Robert Brown",
    amount: 980,
    status: "SHIPPED",
    date: "2026-07-31",
  },
];

export const topProducts = [
  {
    id: 1,
    name: "MacBook Pro",
    sold: 245,
  },
  {
    id: 2,
    name: "iPhone 16 Pro",
    sold: 218,
  },
  {
    id: 3,
    name: "AirPods Pro",
    sold: 187,
  },
  {
    id: 4,
    name: "Samsung S25 Ultra",
    sold: 156,
  },
  {
    id: 5,
    name: "iPad Air",
    sold: 129,
  },
];