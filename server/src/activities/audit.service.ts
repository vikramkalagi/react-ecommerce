import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

import { ActivityAction } from './enums/activity-action.enum.js';
import { EntityType } from './enums/entity-type.enum.js';

@Injectable()
export class AuditService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async log(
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
}