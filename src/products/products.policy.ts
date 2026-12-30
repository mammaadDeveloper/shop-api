import { Policy } from "@nestjs/authorization";
import { User } from "../users/user.js";

@Policy()
export class ProductPolicy{
    manage(user: User | null): boolean{
        return user?.role == 'staff';
    }
}