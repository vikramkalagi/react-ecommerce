import { Injectable, NotFoundException } from '@nestjs/common';

import { Prisma } from '../generated/prisma/client.js';

import { PrismaService } from '../prisma/prisma.service.js';

import {
  buildPaginationMeta,
  getPagination,
} from '../common/utils/pagination.util.js';

import { SortOrder } from '../common/enums/sort-order.enum.js';

import { ActivityQueryDto } from './dto/activity-query.dto.js';
import { ActivitySortField } from './enums/activity-sort-field.enum.js';
import { ActivityMapper } from './activities.mapper.js';
import { ActivityAction } from './enums/activity-action.enum.js';
import { EntityType } from './enums/entity-type.enum.js';

@Injectable()
export class ActivitiesService {
  constructor(private readonly prisma: PrismaService) {}

  private readonly activityInclude = {
    user: true,
  } satisfies Prisma.ActivityInclude;

  async findAll(query: ActivityQueryDto) {
    const where = this.buildWhereClause(query);

    const orderBy = this.buildOrderByClause(query);

    const pagination = getPagination(query.page, query.limit);

    const [activities, total] = await Promise.all([
      this.prisma.activity.findMany({
        where,
        orderBy,
        include: this.activityInclude,
        ...pagination,
      }),

      this.prisma.activity.count({
        where,
      }),
    ]);

    return {
      data: activities.map(ActivityMapper.toResponse),

      meta: buildPaginationMeta(query.page, query.limit, total),
    };
  }

  async findOne(id: string) {
    const activity = await this.findActivityOrThrow(id);

    return ActivityMapper.toResponse(activity);
  }

  async create(
    action: ActivityAction,
    entityType: EntityType,
    entityId: string,
    description: string,
    userId: string,
  ) {
    return this.prisma.activity.create({
      data: {
        action,
        entityType,
        entityId,
        description,
        userId,
      },
    });
  }

  private async findActivityOrThrow(id: string) {
    const activity = await this.prisma.activity.findUnique({
      where: {
        id,
      },
      include: this.activityInclude,
    });

    if (!activity) {
      throw new NotFoundException('Activity not found.');
    }

    return activity;
  }

  private buildWhereClause(query: ActivityQueryDto): Prisma.ActivityWhereInput {
    const where: Prisma.ActivityWhereInput = {};

    if (query.search) {
      where.OR = [
        {
          action: {
            contains: query.search,
            mode: 'insensitive',
          },
        },
        {
          description: {
            contains: query.search,
            mode: 'insensitive',
          },
        },
        {
          user: {
            name: {
              contains: query.search,
              mode: 'insensitive',
            },
          },
        },
        {
          user: {
            email: {
              contains: query.search,
              mode: 'insensitive',
            },
          },
        },
      ];
    }

    if (query.entityType) {
      where.entityType = query.entityType;
    }

    return where;
  }

  private buildOrderByClause(
    query: ActivityQueryDto,
  ): Prisma.ActivityOrderByWithRelationInput {
    const sortBy = query.sortBy ?? ActivitySortField.CREATED_AT;

    const sortOrder = query.sortOrder ?? SortOrder.DESC;

    switch (sortBy) {
      case ActivitySortField.ACTION:
        return {
          action: sortOrder,
        };

      case ActivitySortField.CREATED_AT:
      default:
        return {
          createdAt: sortOrder,
        };
    }
  }
}
