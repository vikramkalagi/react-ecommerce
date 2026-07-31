import { customers as mockCustomers } from "../mock/customers";
import type { Customer } from "../types/customer.types";
import type { CustomerSchema } from "../validations/customer.schema";

let customers: Customer[] = [...mockCustomers];

class CustomerService {
  async getCustomers(): Promise<Customer[]> {
    await this.delay();
    return [...customers];
  }

  async createCustomer(
    data: CustomerSchema
  ): Promise<Customer> {
    await this.delay();

    const customer: Customer = {
      id: crypto.randomUUID(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      city: data.city,
      orders: data.orders,
      totalSpent: data.totalSpent,
      status: data.status,
      createdAt: new Date().toISOString(),
    };

    customers = [customer, ...customers];

    return customer;
  }

  async updateCustomer(
    id: string,
    data: CustomerSchema
  ): Promise<Customer> {
    await this.delay();

    const index = customers.findIndex(
      (customer) => customer.id === id
    );

    if (index === -1) {
      throw new Error("Customer not found");
    }

    customers[index] = {
      ...customers[index],
      ...data,
    };

    return customers[index];
  }

  async deleteCustomer(
    id: string
  ): Promise<void> {
    await this.delay();

    customers = customers.filter(
      (customer) => customer.id !== id
    );
  }

  private delay(ms = 500): Promise<void> {
    return new Promise((resolve) =>
      setTimeout(resolve, ms)
    );
  }
}

export const customerService =
  new CustomerService();