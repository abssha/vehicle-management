import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAppointmentDTO } from './dto/create-appointment.dto';
import { UpdateAppointmentDTO } from './dto/update-appointment.dto';

@Injectable()
export class AppointmentsService {
    
    constructor(
        private readonly prismaService:PrismaService
    ){}

    async getAllAppointments(id:string){
        const appointments = await this.prismaService.appointments.findMany({
            where:{
                vehicle:{
                is:{
                        ownerId:id
                    }
                }
            },
            select:{
                    vehicleId:true,
                    serviceType:true,
                    scheduledDate:true,
                    estimatedCost:true,
                    serviceCentre:true,
                    notes:true
            },
            orderBy:{
                scheduledDate:'asc'
            }
        });

        if(appointments.length===0)
            throw new NotFoundException('No appointments found');

        const formattedAppointments = appointments.map(appointment => ({
            ...appointment,
            scheduledDate: appointment.scheduledDate.toLocaleString('en-IN', {
                timeZone: 'Asia/Kolkata',
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            })
        }));

        return formattedAppointments;
    }

    async getAllAppointmentsById(userId:string,vehicleId:string){
            const appointments = await this.prismaService.appointments.findMany({
                where:{vehicleId, vehicle:{is:{ownerId:userId}}},
                select:{
                    vehicleId:true,
                    serviceType:true,
                    scheduledDate:true,
                    estimatedCost:true,
                    serviceCentre:true,
                    notes:true
                },
                orderBy:{
                    scheduledDate:'asc'
                }
            })

            if(appointments.length===0)
                throw new NotFoundException('No appointments found');

            const formattedAppointments = appointments.map(appointment => ({
            ...appointment,
            scheduledDate: appointment.scheduledDate.toLocaleString('en-IN', {
                    timeZone: 'Asia/Kolkata',
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric'
                })
            }));

            return formattedAppointments;
    }

    async createAppointment(userId:string, appointment:CreateAppointmentDTO){
        const id = appointment.vehicleId;
        
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate()+1)
        tomorrow.setHours(0,0,0,0);

        const scheduledDate = new Date(appointment.scheduledDate);

        if(scheduledDate<tomorrow){
            throw new BadRequestException('Appointment must be schedule for tomorrow or later');
        }

        const vehicle = await this.prismaService.vehicle.findFirst({
            where:{id, ownerId:userId}
        })

        if(!vehicle){
            throw new NotFoundException('Vehicle not found!');
        }

        const createdAppointment = await this.prismaService.appointments.create({
            data:appointment
        })

        return createdAppointment;
    }

    async updateAppointment(userId:string, id:string, appointment:UpdateAppointmentDTO){
        const appointmentExists = await this.prismaService.appointments.findFirst({
            where:{
                id,
                vehicle:{
                    is:{
                        ownerId:userId
                    }
                }
            }
        });

        if(!appointmentExists){
            throw new NotFoundException('Appointment not found');
        }
        
        if(appointment.scheduledDate){
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate()+1)
            tomorrow.setHours(0,0,0,0);

            const scheduledDate = new Date(appointment.scheduledDate);

            if(scheduledDate<tomorrow){
                throw new BadRequestException('Appointment must be schedule for tomorrow or later');
            }
        }

        try{
            const updatedAppointment = await this.prismaService.appointments.update({
                where:{id},
                data:appointment
            })

            return updatedAppointment;
        }catch(error:any){
            if(error.code === 'P2025')
                throw new NotFoundException('Appointment not found')
            if(error.code==='P2023')
                throw new NotFoundException('Invalid id')
        }
    }

    async deleteAppointment(userId:string, id:string){
        const appointmentExists = await this.prismaService.appointments.findFirst({
            where:{
                id,
                vehicle:{
                    is:{
                        ownerId:userId
                    }
                }
            }
        });

        if(!appointmentExists){
            throw new NotFoundException('No appointment found');
        }

        try{
            return await this.prismaService.appointments.delete({
                where:{id}
            })
        }catch(error:any){
            if(error.code==='P2025'){
                throw new NotFoundException('Appointment not found');
            }
        }
    }
}
