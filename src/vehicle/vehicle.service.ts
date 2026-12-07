import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateVehicleDTO } from './dto/create-vehicle.dto';
import { Vehicle } from './interfaces/vehicle.interface';
import { PrismaService } from '../prisma/prisma.service';
import { GetVehicleDTO } from './dto/get-vehicle.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class VehicleService {
    
    constructor(
        private readonly prismaService:PrismaService
    ){}

    async getAllVehicles(query:GetVehicleDTO, userId:string){
        const {page=1, limit=10, fuelType, manufacturingYear, search, sortBy, sortOrder}=query;
        const skip = (page-1)*limit;
        const where:Prisma.VehicleWhereInput={
            ownerId:userId
        };

        if(fuelType){
            where.fuelType=fuelType;
        }

        if (manufacturingYear !== undefined) {
          where.manufacturingYear = manufacturingYear;
        }

        if (search?.trim()) {
        const searchTerm = search.trim();

        where.OR = [
            {
                make: {
                    contains: searchTerm,
                }
            },
            {
                model: {
                    contains: searchTerm,
                }
            },
            {
                registrationNumber: {
                    contains: searchTerm,
                }
            },
        ];
        }
        
        const orderBy:Prisma.VehicleOrderByWithRelationInput = sortBy ? {[sortBy]:sortOrder} : {registrationNumber:'asc'};

        const [vehicles, totalRecords] = await Promise.all([
            this.prismaService.vehicle.findMany({
                select:{
                    registrationNumber:true,
                    make:true,
                    model:true
                },
                where,
                orderBy,
                skip,
                take:limit
            }),

            this.prismaService.vehicle.count({where})
        ]);

        const totalPages=Math.ceil(totalRecords/limit)

        return{
            success:true,
            pagination:{
                currentPage:page,
                count:vehicles.length,
                limit,
                totalRecords,
                totalPages
            },
            data:vehicles
        }
    }

    async getVehicleById(id:string, userId:string){
        try{
            const vehicle = await this.prismaService.vehicle.findFirst({
                where: { id, ownerId:userId },
                select: {
                    make: true,
                    model: true,
                    registrationNumber: true
                }
            });
            
            if(!vehicle)
                throw new NotFoundException('Vehicle not found');
            
            return vehicle;
        }
        catch(error:any){
            throw new NotFoundException('Id invalid')
        }

    }

    async createVehicle(userId:any, createVehicle: CreateVehicleDTO){
        try{
            const createdVehicle =await this.prismaService.vehicle.create({
                data:{
                    ...createVehicle,
                    ownerId:userId
                }
            });

            return createdVehicle;
        }catch(error:any){
            if(error.code === 'P2002'){
                throw new ConflictException("Vehicle with this registration number already exists")
            }
            throw error;
        }
    }

    async updateVehicle(userId:string, id:string, updateVehicleData:Partial<CreateVehicleDTO>){
        try{
            const updatedVehicleData = await this.prismaService.vehicle.update({
                where :{id, ownerId:userId},
                data:updateVehicleData
            })

            return updatedVehicleData;
        }catch(error:any){
            if(error.code === 'P2025'){
                throw new NotFoundException('Vehicle not found');
            }
            if(error.code === 'P2002'){
                throw new ConflictException('Vehicle with this registration number already exists');
            }
            throw error;
        }
    }

    async deleteVehicle(userId:string, id:string){
        try{
            await this.prismaService.vehicle.delete({
                where:{id, ownerId:userId}
            })
        }
        catch(error:any){
            if(error.code==='P2025'){
                throw new NotFoundException('Vehicle not found');
            }
        }
    }

}

