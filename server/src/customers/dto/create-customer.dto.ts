import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateCustomerDto {
  @ApiProperty({
    example: 'John',
  })
  @IsString()
  @MaxLength(100)
  firstName!: string;

  @ApiProperty({
    example: 'Doe',
  })
  @IsString()
  @MaxLength(100)
  lastName!: string;

  @ApiProperty({
    example: 'john.doe@example.com',
  })
  @IsEmail()
  email!: string;

  @ApiPropertyOptional({
    example: '+44 7700 900123',
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  phone?: string;

  @ApiPropertyOptional({
    example: '221B Baker Street, London',
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  address?: string;

  @ApiPropertyOptional({
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}