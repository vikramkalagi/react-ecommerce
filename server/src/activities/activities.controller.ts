import {
  Controller,
  Get,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';


import { ActivitiesService } from './activities.service.js';

import { ActivityQueryDto } from './dto/activity-query.dto.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';

@ApiTags('Activities')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard)
@Controller('activities')
export class ActivitiesController {
  constructor(
    private readonly activitiesService: ActivitiesService,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Get Activities',
  })
  findAll(
    @Query() query: ActivityQueryDto,
  ) {
    return this.activitiesService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get Activity',
  })
  findOne(
    @Param('id') id: string,
  ) {
    return this.activitiesService.findOne(id);
  }
}