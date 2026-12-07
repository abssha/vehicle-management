import { Transform, Type } from "class-transformer"
import { IsEnum, IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Matches, Max, MaxLength, Min } from "class-validator"

export enum FuelType{
    PETROL = 'PETROL',
    DIESEL = 'DIESEL',
    ELECTRIC = 'ELECTRIC',
    HYBRID = 'HYBRID',
    CNG = 'CNG'
}

export class CreateVehicleDTO{

    @Transform(({value})=>
        typeof value==='string' 
        ? value.replace(/\s+/g,'').toUpperCase() 
        : value
    )
    @IsString()
    @IsNotEmpty()
    @Matches(/^[A-Z]{2}\d{1,2}[A-Z]{1,3}\d{1,4}$/, {message:'Invalid registration number format'})
    registrationNumber:string

    @IsString()
    @IsNotEmpty()
    @Transform(({value})=>
        typeof value==='string'
        ? value.trim().toUpperCase()
        : value
    )
    make:string

    @Transform(({value})=>
        typeof value==='string'
        ? value.trim().toUpperCase()
        : value
    )
    @IsString()
    @IsNotEmpty()
    model:string

    @Type(()=>Number)
    @IsInt()
    @Min(1990)
    @Max(new Date().getFullYear())
    manufacturingYear:number

    @IsEnum(FuelType)
    fuelType:FuelType

    @Type(()=>Number)
    @IsInt()
    @Min(0)
    currentOdometer:number

    @IsOptional()
    @Transform(({value})=>{
        typeof value==='string'
        ? value.trim()
        : value
    })
    @IsString()
    @MaxLength(50)
    nickname?:string
}