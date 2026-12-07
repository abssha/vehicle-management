import { Body, Controller, DefaultValuePipe, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import { CreateVehicleDTO } from './dto/create-vehicle.dto';
import { UpdateVehicleDTO } from './dto/update-vehicle.dto';
import { GetVehicleDTO } from './dto/get-vehicle.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';

interface AuthenticatedUser{
    user:{
        sub:string,
        email:string,
        role:string
    }
}

@Controller('vehicle')
@UseGuards(JwtAuthGuard)
export class VehicleController {
    constructor(
        private vehicleService:VehicleService
    ){}

    @HttpCode(200)
    @Get()
    async getAllVehicle(
        @Req() request:AuthenticatedUser,
        @Query() query:GetVehicleDTO
    ){
        const userId = request.user.sub
        return await this.vehicleService.getAllVehicles(query,userId);        
    }

    @Get(':id')
    async getVehicleById(
        @Req() request:AuthenticatedUser,
        @Param('id') id:string
    ){
        const vehicle = await this.vehicleService.getVehicleById(id, request.user.sub);

        return {
            success:true,
            message: 'Vehicle retrieved',
            data:vehicle
        }
    }

    @HttpCode(201)
    @Post()
    async createVehicle(
        @Req() request:AuthenticatedUser,
        @Body() createvehicle:CreateVehicleDTO
    ){
        const userId = request.user.sub;
        const vehicle = await this.vehicleService.createVehicle(userId,createvehicle);

        return{
            success:true,
            message:'Vehicle created successfully',
            data:vehicle
        }
    }

    @HttpCode(200)
    @Patch(':id')
    async updateVehicle(@Req() request:AuthenticatedUser,
    @Param('id') id:string, 
    @Body() updateVehicle:UpdateVehicleDTO
    ){
        const updatedVehicle = await this.vehicleService.updateVehicle(request.user.sub,id,updateVehicle);
        
        return{
            success:true,
            message: 'Vehicle updated successfully',
            data: updatedVehicle
        }
    }

    @HttpCode(204)
    @Delete(':id')
    async deleteVehicle(
        @Req() request:AuthenticatedUser,
        @Param('id') id:string
    ){
        await this.vehicleService.deleteVehicle(request.user.sub,id);
    }
}
