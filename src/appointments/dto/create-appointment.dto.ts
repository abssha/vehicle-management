import { Type } from "class-transformer"
import { IsDateString, IsEnum, IsInt, IsMongoId, IsNotEmpty, IsOptional, IsString, Min } from "class-validator"
import { ServiceType } from '@prisma/client';

export class CreateAppointmentDTO{
    @IsMongoId()
    vehicleId:string

    @IsEnum(ServiceType)
    serviceType:ServiceType

    @IsDateString()
    scheduledDate:string

    @Type(()=>Number)
    @IsInt()
    @Min(0)
    estimatedCost:number

    @IsString()
    @IsNotEmpty()
    serviceCentre:string

    @IsString()
    @IsOptional()
    notes?:string
}