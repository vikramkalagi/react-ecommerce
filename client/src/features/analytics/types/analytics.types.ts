export interface RevenueData {
  month: string;
  revenue: number;
  orders: number;
}

export interface OrderStatusData {
  status: string;
  count: number;
}

export interface ProductPerformance {
  product: string;
  unitsSold: number;
  revenue: number;
}

export interface CustomerGrowthData {
  month: string;
  newCustomers: number;
  returningCustomers: number;
}

export interface AnalyticsSummary {
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  growth: number;
}