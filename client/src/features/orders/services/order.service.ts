import { orders as mockOrders } from "../mock/orders";
import type { Order } from "../types/order.types";
import type { OrderSchema } from "../validation/order.schema";

let orders: Order[] = [...mockOrders];

class OrderService {
  async getOrders(): Promise<Order[]> {
    await this.delay();
    return [...orders];
  }

  async createOrder(data: OrderSchema): Promise<Order> {
    await this.delay();

    const newOrder: Order = {
      id: crypto.randomUUID(),
      orderNumber: `#${100000 + orders.length + 1}`,
      customerName: data.customerName,
      email: data.email,
      items: data.items,
      total: data.total,
      status: data.status,
      createdAt: new Date().toISOString(),
    };

    orders = [newOrder, ...orders];

    return newOrder;
  }

  async updateOrder(
    id: string,
    data: OrderSchema
  ): Promise<Order> {
    await this.delay();

    const index = orders.findIndex((order) => order.id === id);

    if (index === -1) {
      throw new Error("Order not found");
    }

    orders[index] = {
      ...orders[index],
      customerName: data.customerName,
      email: data.email,
      items: data.items,
      total: data.total,
      status: data.status,
    };

    return orders[index];
  }

  async deleteOrder(id: string): Promise<void> {
    await this.delay();

    orders = orders.filter((order) => order.id !== id);
  }

  private delay(ms = 500): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  }
}

export const orderService = new OrderService();