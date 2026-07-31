import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { ProductQueryDto } from './dto/product-query.dto.js';
import { Prisma } from '../generated/prisma/client.js';
import {
  buildPaginationMeta,
  getPagination,
} from '../common/utils/pagination.util.js';
import { ActivitiesService } from '../activities/activities.service.js';
import { ActivityAction } from '../activities/enums/activity-action.enum.js';
import { EntityType } from '../activities/enums/entity-type.enum.js';
import { ProductMapper } from './product.mapper.js';
import type { AuthenticatedUser } from '../common/interfaces/authenticated-user.interface.js';
import { AuditService } from '../activities/audit.service.js';

@Injectable()
export class ProductsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  async findAll(query: ProductQueryDto) {
    const { page, limit } = query;

    //const skip = (page - 1) * limit;

    const where = this.buildWhereClause(query);
    const orderBy = this.buildOrderByClause(query);

    const pagination = getPagination(page, limit);

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        orderBy,
        ...pagination,
      }),

      this.prisma.product.count({
        where,
      }),
    ]);

    return {
      data: ProductMapper.toResponseList(products),
      meta: buildPaginationMeta(page, limit, total),
    };
  }

  async create(createProductDto: CreateProductDto, user: AuthenticatedUser) {
    const product = await this.prisma.product.create({
      data: createProductDto,
    });

    await this.auditService.log(
      ActivityAction.CREATE,
      EntityType.PRODUCT,
      product.id,
      `Created product '${product.name}'`,
      user.id,
    );

    return ProductMapper.toResponse(product);
  }

  async findOne(id: string) {
    return this.findProductOrThrow(id);
  }

  async update(
    id: string,
    updateProductDto: UpdateProductDto,
    user: AuthenticatedUser,
  ) {
    const product = await this.findProductOrThrow(id);
    const updatedProduct = await this.prisma.product.update({
      where: { id },
      data: updateProductDto,
    });
    await this.auditService.log(
      ActivityAction.UPDATE,
      EntityType.PRODUCT,
      product.id,
      `Updated product '${product.name}'`,
      user.id,
    );
    return ProductMapper.toResponse(updatedProduct);
  }

  async delete(id: string, user: AuthenticatedUser) {
    const product = await this.findProductOrThrow(id);

    await this.prisma.product.delete({
      where: {
        id,
      },
    });

    await this.auditService.log(
      ActivityAction.DELETE,
      EntityType.PRODUCT,
      product.id,
      `Deleted product '${product.name}'`,
      user.id,
    );

    return {
      message: 'Product deleted successfully.',
    };
  }

  private async findProductOrThrow(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  private buildWhereClause(query: ProductQueryDto): Prisma.ProductWhereInput {
    const { search, status, minPrice, maxPrice, minStock, maxStock } = query;

    const where: Prisma.ProductWhereInput = {};

    if (search) {
      where.name = {
        contains: search,
        mode: 'insensitive',
      };
    }

    if (status) {
      where.status = status;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};

      if (minPrice !== undefined) {
        where.price.gte = minPrice;
      }

      if (maxPrice !== undefined) {
        where.price.lte = maxPrice;
      }
    }

    if (minStock !== undefined || maxStock !== undefined) {
      where.stock = {};

      if (minStock !== undefined) {
        where.stock.gte = minStock;
      }

      if (maxStock !== undefined) {
        where.stock.lte = maxStock;
      }
    }

    return where;
  }

  private buildOrderByClause(
    query: ProductQueryDto,
  ): Prisma.ProductOrderByWithRelationInput {
    const { sortBy, sortOrder } = query;

    if (!sortBy) {
      return {
        createdAt: 'desc',
      };
    }

    return {
      [sortBy]: sortOrder,
    };
  }
}
