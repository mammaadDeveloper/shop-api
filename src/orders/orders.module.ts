import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service.js';
import { OrderPolicy } from './orders.policy.js';

@Module({
    providers: [OrdersService, OrderPolicy],
    exports: [OrdersService]
})
export class OrdersModule {}
