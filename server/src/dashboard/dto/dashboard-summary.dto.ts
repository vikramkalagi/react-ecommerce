import { ApiProperty } from '@nestjs/swagger';

export class DashboardSummaryDto {
  @ApiProperty({
    example: 250,
    description: 'Total number of products',
  })
  totalProducts!: number;

  @ApiProperty({
    example: 230,
    description: 'Number of active products',
  })
  activeProducts!: number;

  @ApiProperty({
    example: 20,
    description: 'Number of inactive products',
  })
  inactiveProducts!: number;

  @ApiProperty({
    example: 15,
    description: 'Products with low stock',
  })
  lowStockProducts!: number;

  @ApiProperty({
    example: 5,
    description: 'Products that are out of stock',
  })
  outOfStockProducts!: number;
}