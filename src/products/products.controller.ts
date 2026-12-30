import { Public } from '@nestjs/authentication';
import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiSecurity } from '@nestjs/swagger';
import z from 'zod';
import {
  CreateProductDto,
  createProductSchema,
  ListProductsQuery,
  listProductsQuerySchema,
  UpdateProductDto,
  updateProductSchema,
} from './products.schemas.js';
import { ProductsService } from './products.service.js';
import { Can } from '@nestjs/authorization';
import { ProductPolicy } from './products.policy.js';

const productId = { schema: z.uuid() };

@Controller('products')
export class ProductsController {
  constructor(private readonly producstService: ProductsService) {}

  @Public()
  @ApiSecurity({})
  @Get()
  findAll(
    @Query({ schema: listProductsQuerySchema }) query: ListProductsQuery,
  ) {
    return this.producstService.findAll(query);
  }

  @Public()
  @ApiSecurity({})
  @Get(':id')
  findOne(@Param('id', productId) id: string) {
    return this.producstService.findOne(id);
  }

  @Can(ProductPolicy, 'manage')
  @Post()
  create(@Body({ schema: createProductSchema }) body: CreateProductDto) {
    return this.producstService.create(body);
  }

  @Can(ProductPolicy, 'manage')
  @Patch(':id')
  update(
    @Param('id', productId) id: string,
    @Body({ schema: updateProductSchema }) body: UpdateProductDto,
  ) {
    return this.producstService.update(id, body);
  }
}
