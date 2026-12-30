import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';
import { ProductPolicy } from './products.policy.js';

@Module({
    controllers: [ProductsController],
    providers: [ProductsService, ProductPolicy],
    exports: [ProductsService],
})
export class ProductsModule {}
