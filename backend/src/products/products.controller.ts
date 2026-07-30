import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { Delete, HttpCode, HttpStatus } from '@nestjs/common';

import { Roles } from '../common/decorators/roles.decorator.js';
import { ProductStatus, UserRole } from '../generated/prisma/enums.js';
import { Auth } from '../common/decorators/auth.decorator.js';
import { ApiQuery } from '@nestjs/swagger';
import { SortOrder } from '../common/enums/sort-order.enum.js';
import { ProductSortField } from './enums/product-sort-field.enum.js';
import { ProductQueryDto } from './dto/product-query.dto.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';
import type { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface.js';

@Auth()
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    example: 10,
  })
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
    example: 'iphone',
  })
  @ApiQuery({
    name: 'sortBy',
    required: false,
    enum: ProductSortField,
  })
  @ApiQuery({
    name: 'sortOrder',
    required: false,
    enum: SortOrder,
  })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: ProductStatus,
  })
  @ApiQuery({
    name: 'minPrice',
    required: false,
    type: Number,
  })
  @ApiQuery({
    name: 'maxPrice',
    required: false,
    type: Number,
  })
  @ApiQuery({
    name: 'minStock',
    required: false,
    type: Number,
  })
  @ApiQuery({
    name: 'maxStock',
    required: false,
    type: Number,
  })
  @Get()
  findAll(@Query() paginationQuery: ProductQueryDto) {
    return this.productsService.findAll(paginationQuery);
  }

  @Post()
  create(
    @Body() dto: CreateProductDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.productsService.create(dto, user);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateProductDto: UpdateProductDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.productsService.update(id, updateProductDto, user);
  }

  @Roles(UserRole.ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.productsService.delete(id, user);
  }
}
