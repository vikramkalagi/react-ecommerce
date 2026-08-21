export type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
    "ALL STATUS";

export interface UpdateOrderStatusData {
  status: OrderStatus;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  totalAmount: string;
  createdAt: string;

  customer: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };

  items: OrderItem[];
}

export interface OrderItem {
  id: string;
  quantity: number;
  unitPrice: string;

  product: {
    id: string;
    sku: string;
    name: string;
  };
}

export interface OrderFormData {
  customerId: string;
  items: {
    productId: string;
    quantity: number;
  }[];
}
