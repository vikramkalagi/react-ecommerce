import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { Prisma } from '../generated/prisma/client.js';

import { PrismaService } from '../prisma/prisma.service.js';

import { CreateCustomerDto } from './dto/create-customer.dto.js';
import { UpdateCustomerDto } from './dto/update-customer.dto.js';
import { CustomerQueryDto } from './dto/customer-query.dto.js';
import { CustomerSortField } from './enums/customer-sort-field.enum.js';
import { SortOrder } from '../common/enums/sort-order.enum.js';
import {
  buildPaginationMeta,
  getPagination,
} from '../common/utils/pagination.util.js';
import { CustomerMapper } from './customer.mapper.js';

@Injectable()
export class CustomersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateCustomerDto) {
    const existing = await this.prisma.customer.findUnique({
      where: {
        email: dto.email,
      },
    });

    if (existing) {
      throw new ConflictException('Customer email already exists.');
    }

    return this.prisma.customer.create({
      data: dto,
    });
  }

  async findAll(query: CustomerQueryDto) {
    const page = query.page;
    const limit = query.limit;

    const where = this.buildWhereClause(query);
    const orderBy = this.buildOrderByClause(query);

    const pagination = getPagination(page, limit);

    const [customers, total] = await Promise.all([
      this.prisma.customer.findMany({
        where,
        orderBy,
        ...pagination,
      }),

      this.prisma.customer.count({
        where,
      }),
    ]);

    return {
      data: CustomerMapper.toResponseList(customers),
      meta: buildPaginationMeta(page, limit, total),
    };
  }

  async findOne(id: string) {
    return this.findCustomerOrThrow(id);
  }

  async update(id: string, dto: UpdateCustomerDto) {
    await this.findCustomerOrThrow(id);

    if (dto.email) {
      const existing = await this.prisma.customer.findUnique({
        where: {
          email: dto.email,
        },
      });

      if (existing && existing.id !== id) {
        throw new ConflictException('Customer email already exists.');
      }
    }

    return this.prisma.customer.update({
      where: {
        id,
      },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findCustomerOrThrow(id);

    return this.prisma.customer.delete({
      where: { id },
    });
  }

  private buildWhereClause(query: CustomerQueryDto): Prisma.CustomerWhereInput {
    const where: Prisma.CustomerWhereInput = {};

    if (query.search) {
      where.OR = [
        {
          firstName: {
            contains: query.search,
            mode: 'insensitive',
          },
        },
        {
          lastName: {
            contains: query.search,
            mode: 'insensitive',
          },
        },
        {
          email: {
            contains: query.search,
            mode: 'insensitive',
          },
        },
      ];
    }

    if (query.isActive !== undefined) {
      where.isActive = query.isActive;
    }

    return where;
  }

  private buildOrderByClause(
    query: CustomerQueryDto,
  ): Prisma.CustomerOrderByWithRelationInput {
    const sortBy = query.sortBy ?? CustomerSortField.CREATED_AT;
    const sortOrder = query.sortOrder ?? SortOrder.DESC;

    return {
      [sortBy]: sortOrder,
    };
  }

  private async findCustomerOrThrow(id: string) {
    const customer = await this.prisma.customer.findUnique({
      where: {
        id,
      },
    });

    if (!customer) {
      throw new NotFoundException(`Customer with ID '${id}' not found.`);
    }

    return CustomerMapper.toResponse(customer);
  }
}
