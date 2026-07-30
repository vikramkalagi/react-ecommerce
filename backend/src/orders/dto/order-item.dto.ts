import {
  ApiProperty,
} from '@nestjs/swagger';

import {
  IsInt,
  IsPositive,
  IsString,
} from 'class-validator';

export class OrderItemDto {
  @ApiProperty({
    example: 'product-uuid',
  })
  @IsString()
  productId!: string;

  @ApiProperty({
    example: 2,
  })
  @IsInt()
  @IsPositive()
  quantity!: number;
}