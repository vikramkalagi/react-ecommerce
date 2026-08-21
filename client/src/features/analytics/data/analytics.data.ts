import type {
  AnalyticsSummary,
  CustomerGrowthData,
  OrderStatusData,
  ProductPerformance,
  RevenueData,
} from "../types/analytics.types";

export const analyticsSummary: AnalyticsSummary = {
  totalRevenue: 284650,
  totalOrders: 1842,
  averageOrderValue: 154.53,
  growth: 18.7,
};

export const revenueData: RevenueData[] = [
  {
    month: "Jan",
    revenue: 32500,
    orders: 210,
  },
  {
    month: "Feb",
    revenue: 38200,
    orders: 245,
  },
  {
    month: "Mar",
    revenue: 41800,
    orders: 278,
  },
  {
    month: "Apr",
    revenue: 45600,
    orders: 295,
  },
  {
    month: "May",
    revenue: 52100,
    orders: 342,
  },
  {
    month: "Jun",
    revenue: 54500,
    orders: 365,
  },
];

export const orderStatusData: OrderStatusData[] = [
  {
    status: "Pending",
    count: 124,
  },
  {
    status: "Processing",
    count: 218,
  },
  {
    status: "Shipped",
    count: 386,
  },
  {
    status: "Delivered",
    count: 1024,
  },
  {
    status: "Cancelled",
    count: 90,
  },
];

export const productPerformance: ProductPerformance[] = [
  {
    product: "Wireless Headphones",
    unitsSold: 342,
    revenue: 34200,
  },
  {
    product: "Smart Watch",
    unitsSold: 287,
    revenue: 28700,
  },
  {
    product: "Bluetooth Speaker",
    unitsSold: 241,
    revenue: 24100,
  },
  {
    product: "Mechanical Keyboard",
    unitsSold: 198,
    revenue: 19800,
  },
  {
    product: "Gaming Mouse",
    unitsSold: 176,
    revenue: 17600,
  },
];

export const customerGrowthData: CustomerGrowthData[] = [
  {
    month: "Jan",
    newCustomers: 85,
    returningCustomers: 42,
  },
  {
    month: "Feb",
    newCustomers: 102,
    returningCustomers: 51,
  },
  {
    month: "Mar",
    newCustomers: 118,
    returningCustomers: 64,
  },
  {
    month: "Apr",
    newCustomers: 132,
    returningCustomers: 72,
  },
  {
    month: "May",
    newCustomers: 148,
    returningCustomers: 81,
  },
  {
    month: "Jun",
    newCustomers: 165,
    returningCustomers: 94,
  },
];