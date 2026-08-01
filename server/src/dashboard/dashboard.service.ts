import { Injectable } from '@nestjs/common';
import { ProductStatus } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { LOW_STOCK_THRESHOLD } from '../common/constants/inventory.constants.js';

@Injectable()
export class DashboardService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async getSummary() {
    const [
      totalProducts,
      activeProducts,
      inactiveProducts,
      lowStockProducts,
      outOfStockProducts,
    ] = await Promise.all([
      this.prisma.product.count(),

      this.prisma.product.count({
        where: {
          status: ProductStatus.ACTIVE,
        },
      }),

      this.prisma.product.count({
        where: {
          status: ProductStatus.INACTIVE,
        },
      }),

      this.prisma.product.count({
        where: {
          stock: {
            gt: 0,
            lte: LOW_STOCK_THRESHOLD,
          },
        },
      }),

      this.prisma.product.count({
        where: {
          stock: 0,
        },
      }),
    ]);

    return {
      totalProducts,
      activeProducts,
      inactiveProducts,
      lowStockProducts,
      outOfStockProducts,
    };
  }
}