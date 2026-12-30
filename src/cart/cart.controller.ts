import { Body, Controller, Delete, Get, Param, Put } from "@nestjs/common";
import { CartService } from "./cart.service.js";
import { Can } from "@nestjs/authorization";
import { CurrentUser } from "@nestjs/authentication";
import z from "zod";
import { SetQuantityDto, setQuantitySchema } from "./cart.schemas.js";

const productId = {schema: z.uuid()};

@Can.Anyone()
@Controller('cart')
export class CartController{
    constructor(
        private readonly cartService: CartService,
    ){}

    @Get()
    get(@CurrentUser('id') userId: string){
        return this.cartService.get(userId);
    }

    @Put('items/:productId')
    setQuantity(
        @CurrentUser('id') userId: string,
        @Param('id', productId) productId: string,
        @Body({schema: setQuantitySchema}) body: SetQuantityDto
    ){
        return this.cartService.setQuantity(userId, productId, body);
    }

    @Delete('items/:productId')
    remove(@CurrentUser('id') userId: string, @Param('productId', productId) productId: string){
        return this.cartService.remove(userId, productId);
    }
}