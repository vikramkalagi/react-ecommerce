import { Prisma } from '../generated/prisma/client.js';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import {
  Product,
} from '../generated/prisma/client.js';

import { PrismaService } from '../prisma/prisma.service.js';

import { CreateOrderDto } from './dto/create-order.dto.js';
import { OrderQueryDto } from './dto/order-query.dto.js';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto.js';

import { OrderMapper } from './order.mapper.js';

import { generateOrderNumber } from './utils/order-number.util.js';

import {
  buildPaginationMeta,
  getPagination,
} from '../common/utils/pagination.util.js';

import { OrderSortField } from './enums/order-sort-field.enum.js';
import { SortOrder } from '../common/enums/sort-order.enum.js';
import { Decimal } from '@prisma/client/runtime/client';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  private readonly orderInclude = {
    customer: true,
    orderItems: {
      include: {
        product: true,
      },
    },
  } satisfies Prisma.OrderInclude;

  async create(dto: CreateOrderDto) {
    await this.validateCustomer(dto.customerId);

    const products = await this.getProductsMap(dto);

    this.validateStock(dto, products);

    const total = this.calculateTotal(dto, products);

    const order = await this.createOrderTransaction(dto, products, total);

    return OrderMapper.toResponse(order);
  }

  async findAll(query: OrderQueryDto) {
    const where = this.buildWhereClause(query);

    const orderBy = this.buildOrderByClause(query);

    const pagination = getPagination(query.page, query.limit);

    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where,
        orderBy,
        include: this.orderInclude,
        ...pagination,
      }),

      this.prisma.order.count({
        where,
      }),
    ]);

    return {
      data: orders.map(OrderMapper.toResponse),

      meta: buildPaginationMeta(query.page, query.limit, total),
    };
  }

  async findOne(id: string) {
    const order = await this.findOrderOrThrow(id);

    return OrderMapper.toResponse(order);
  }
  async updateStatus(id: string, dto: UpdateOrderStatusDto) {
    await this.findOrderOrThrow(id);

    const order = await this.prisma.order.update({
      where: {
        id,
      },
      data: {
        status: dto.status,
      },
      include: this.orderInclude,
    });

    return OrderMapper.toResponse(order);
  }

  async remove(id: string) {
    await this.findOrderOrThrow(id);

    await this.prisma.order.delete({
      where: {
        id,
      },
    });

    return {
      message: 'Order deleted successfully.',
    };
  }

  private async createOrderTransaction(
    dto: CreateOrderDto,
    products: Map<string, Product>,
    totalAmount: Decimal,
  ) {
    return this.prisma.$transaction(async (tx) => {
      const order = await tx.order.create({
        data: {
          orderNumber: generateOrderNumber(),
          customerId: dto.customerId,
          totalAmount,
        },
        include: this.orderInclude,
      });

      await tx.orderItem.createMany({
        data: dto.items.map((item) => ({
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: products.get(item.productId)!.price,
        })),
      });

      await Promise.all(
        dto.items.map((item) =>
          tx.product.update({
            where: { id: item.productId },
            data: {
              stock: {
                decrement: item.quantity,
              },
            },
          }),
        ),
      );

      return tx.order.findUniqueOrThrow({
        where: {
          id: order.id,
        },
        include: this.orderInclude,
      });
    });
  }

  private async findOrderOrThrow(id: string) {
    const order = await this.prisma.order.findUnique({
      where: {
        id,
      },
      include: this.orderInclude,
    });

    if (!order) {
      throw new NotFoundException('Order not found.');
    }

    return order;
  }

  private async validateCustomer(customerId: string) {
    const customer = await this.prisma.customer.findUnique({
      where: {
        id: customerId,
      },
    });

    if (!customer) {
      throw new NotFoundException('Customer not found.');
    }

    return customer;
  }

  private async getProductsMap(
    dto: CreateOrderDto,
  ): Promise<Map<string, Product>> {
    const productIds = [...new Set(dto.items.map((item) => item.productId))];

    const products = await this.prisma.product.findMany({
      where: {
        id: {
          in: productIds,
        },
      },
    });

    const productMap = new Map<string, Product>();

    for (const product of products) {
      productMap.set(product.id, product);
    }

    return productMap;
  }

  private validateStock(dto: CreateOrderDto, products: Map<string, Product>) {
    for (const item of dto.items) {
      const product = products.get(item.productId);

      if (!product) {
        throw new NotFoundException(
          `Product with ID '${item.productId}' not found.`,
        );
      }

      if (product.stock < item.quantity) {
        throw new BadRequestException(
          `Insufficient stock for '${product.name}'. Available: ${product.stock}, Requested: ${item.quantity}`,
        );
      }
    }
  }

  private calculateTotal(
    dto: CreateOrderDto,
    products: Map<string, Product>,
  ): Decimal {
    let total = new Decimal(0);

    for (const item of dto.items) {
      const product = products.get(item.productId)!;

      total = total.plus(product.price.mul(item.quantity));
    }

    return total;
  }

  private buildWhereClause(query: OrderQueryDto): Prisma.OrderWhereInput {
    const where: Prisma.OrderWhereInput = {};

    if (query.search) {
      where.OR = [
        {
          orderNumber: {
            contains: query.search,
            mode: 'insensitive',
          },
        },
        {
          customer: {
            firstName: {
              contains: query.search,
              mode: 'insensitive',
            },
          },
        },
        {
          customer: {
            lastName: {
              contains: query.search,
              mode: 'insensitive',
            },
          },
        },
        {
          customer: {
            email: {
              contains: query.search,
              mode: 'insensitive',
            },
          },
        },
      ];
    }

    if (query.status) {
      where.status = query.status;
    }

    return where;
  }

  private buildOrderByClause(
    query: OrderQueryDto,
  ): Prisma.OrderOrderByWithRelationInput {
    const sortBy = query.sortBy ?? OrderSortField.CREATED_AT;

    const sortOrder = query.sortOrder ?? SortOrder.DESC;

    switch (sortBy) {
      case OrderSortField.ORDER_NUMBER:
        return {
          orderNumber: sortOrder,
        };

      case OrderSortField.TOTAL_AMOUNT:
        return {
          totalAmount: sortOrder,
        };

      case OrderSortField.STATUS:
        return {
          status: sortOrder,
        };

      case OrderSortField.CREATED_AT:
      default:
        return {
          createdAt: sortOrder,
        };
    }
  }
}
