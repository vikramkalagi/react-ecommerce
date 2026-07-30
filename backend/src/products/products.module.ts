import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';
import { ActivitiesModule } from '../activities/activities.module.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  imports: [
    ActivitiesModule,
  ],
  controllers: [ProductsController],
  providers: [
    ProductsService,
    PrismaService,
  ],
})
export class ProductsModule {}