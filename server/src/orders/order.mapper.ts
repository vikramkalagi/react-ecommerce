import { Prisma } from '../generated/prisma/client.js';

export class OrderMapper {
  static toResponse(
    order: Prisma.OrderGetPayload<{
      include: {
        customer: true;
        orderItems: {
          include: {
            product: true;
          };
        };
      };
    }>,
  ) {
    return {
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status,
      totalAmount: order.totalAmount.toString(),
      createdAt: order.createdAt,

      customer: {
        id: order.customer.id,
        firstName: order.customer.firstName,
        lastName: order.customer.lastName,
        email: order.customer.email,
      },

      items: order.orderItems.map((item) => ({
        id: item.id,
        quantity: item.quantity,
        unitPrice: item.unitPrice.toString(),

        product: {
          id: item.product.id,
          sku: item.product.sku,
          name: item.product.name,
        },
      })),
    };
  }
}