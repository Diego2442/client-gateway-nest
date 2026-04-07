import { Type } from "class-transformer";
import { IsNumber, IsPositive } from "class-validator";

export class ItemOrderDto {

    @IsNumber()
    @IsPositive()
    productId: number;

    @IsNumber()
    @IsPositive()
    quantity: number;

    @IsNumber()
    @IsPositive()
    //@Type(() => Number) //Esto se hace en caso que el número venga "20" entre comillas
    price: number;
}