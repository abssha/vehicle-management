import { UserRole } from "@prisma/client"
import { Transform } from "class-transformer"
import { IsEmail, IsNotEmpty, IsString, MaxLength, Min, Max, MinLength, IsOptional } from "class-validator"

export class RegisterDTO {

    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    name:string

    @Transform(({value})=>
        typeof value==='string' ? value.trim().toLowerCase():value
    )
    @IsEmail()
    email:string

    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    password:string

    @IsOptional()
    @IsString()
    role:UserRole
}
