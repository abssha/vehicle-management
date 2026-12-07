import { Controller, Get, Post, Body, Param, Patch, Delete, HttpCode, Req, UseGuards } from '@nestjs/common';
import { CreateAppointmentDTO } from './dto/create-appointment.dto';
import { AppointmentsService } from './appointments.service';
import { UpdateAppointmentDTO } from './dto/update-appointment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';

interface AuthenticatedUser{
    user:{
        sub:string,
        email:string,
        role:string
    }
}

@Controller('appointments')
@UseGuards(JwtAuthGuard)
export class AppointmentsController {
    constructor(
        private readonly appointmentService:AppointmentsService
    ){}

    @HttpCode(200)
    @Get()
    async getAllAppointments(@Req() request:AuthenticatedUser){
        const appointments = await this.appointmentService.getAllAppointments(request.user.sub);
        
        return {
            success:true,
            message:'Appointments fetched successfully',
            count:appointments?.length,
            data:appointments
        }
    }

    @HttpCode(200)
    @Get(':id')
    async getAppointemnets(
        @Req() request:AuthenticatedUser,
        @Param('id') vehicleId:string
    )
    {
        const appointments = await this.appointmentService.getAllAppointmentsById(request.user.sub,vehicleId);
        
        return{
            success:true,
            message:'Appointments fetched successfully',
            count:appointments.length,
            data:appointments
        }
    }

    @HttpCode(201)
    @Post()
    async createAppointment(
        @Req() request:AuthenticatedUser,
        @Body() appointment:CreateAppointmentDTO
    ){
        const createdAppointment = await this.appointmentService.createAppointment(request.user.sub,appointment)
        return{
            success:true,
            message:'Appointment created successfully',
            data:createdAppointment
        }      
    }

    @HttpCode(200)
    @Patch(':id')
    async updateAppointment(
        @Req() request:AuthenticatedUser,
        @Param('id') id:string, @Body() appointment:UpdateAppointmentDTO
    ){
        const updatedAppointment = await this.appointmentService.updateAppointment(request.user.sub,id,appointment);

        return{
            success:true,
            message:'Appointment updated successfully',
            data:updatedAppointment
        }
    }

    @HttpCode(204)
    @Delete(':id')
        async deleteAppointment(
            @Req() request:AuthenticatedUser,
            @Param('id') id:string
        ){
            return this.appointmentService.deleteAppointment(request.user.sub,id);
        }
}
