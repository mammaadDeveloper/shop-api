import { CurrentUser } from "@nestjs/authentication";
import { Can } from "@nestjs/authorization";
import { Controller, Get } from "@nestjs/common";
import { User } from "./user.js";

@Controller('me')
@Can.Anyone()
export class MeController {
    @Get()
    me(@CurrentUser() user: User){
        return user;
    }
}