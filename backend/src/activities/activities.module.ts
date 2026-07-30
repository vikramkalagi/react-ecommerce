import { Module } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

import { ActivitiesController } from './activities.controller.js';
import { ActivitiesService } from './activities.service.js';
import { AuditService } from './audit.service.js';

@Module({
  controllers: [ActivitiesController],
  providers: [
    ActivitiesService,
    AuditService, 
    PrismaService,
  ],
  exports: [
    ActivitiesService,
    AuditService,
  ],
})
export class ActivitiesModule {}