import { IsOptional, Min, Max, IsInt, IsEnum, IsString, MaxLength, IsIn } from "class-validator"
import { Type } from "class-transformer"
import { FuelType } from "@prisma/client";

export const VEHICLE_SORT_FIELDS = [
  'make',
  'model',
  'manufacturingYear',
  'currentOdometer',
  'registrationNumber',
] as const;

export class GetVehicleDTO{
    
    @IsOptional()
    @Type(()=>Number)
    @Min(1)
    @IsInt()
    @Max(20)
    page?:number=1

    @IsOptional()
    @Type(()=>Number)
    @Min(1)
    @Max(10)
    limit?:number=10

    @IsOptional()
    @IsEnum(FuelType)
    fuelType?:FuelType

    @IsOptional()
    @Type(()=>Number)
    @Min(1900)
    @Max(2100)
    manufacturingYear:number

    @IsOptional()
    @IsString()
    @MaxLength(100)
    search?:string

    @IsOptional()
    @IsIn(VEHICLE_SORT_FIELDS)
    sortBy?:(typeof VEHICLE_SORT_FIELDS)[number]

    @IsOptional()
    @IsIn(['asc','desc'])
    sortOrder:'asc' | 'desc' ='asc'
}