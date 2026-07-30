import {
  Controller,
  Get,
  UseGuards,
} from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { DashboardService } from './dashboard.service.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { DashboardSummaryDto } from './dto/dashboard-summary.dto.js';

@ApiTags('Dashboard')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(
    private readonly dashboardService: DashboardService,
  ) {}

  @Get('summary')
  @ApiOperation({
    summary: 'Get dashboard summary',
  })
  @ApiOkResponse({
    type: DashboardSummaryDto,
  })
  getSummary() {
    return this.dashboardService.getSummary();
  }
}