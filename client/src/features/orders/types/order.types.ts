export type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  total: number;
  items: number;
  status: OrderStatus;
  createdAt: string;
}