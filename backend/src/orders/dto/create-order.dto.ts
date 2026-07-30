import {
  ApiProperty,
} from '@nestjs/swagger';

import {
  ArrayMinSize,
  IsArray,
  IsString,
  ValidateNested,
} from 'class-validator';

import { Type } from 'class-transformer';

import { OrderItemDto } from './order-item.dto.js';

export class CreateOrderDto {
  @ApiProperty({
    example: 'customer-uuid',
  })
  @IsString()
  customerId!: string;

  @ApiProperty({
    type: [OrderItemDto],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items!: OrderItemDto[];
}
