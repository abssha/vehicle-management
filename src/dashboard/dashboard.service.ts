import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundError } from 'rxjs';

@Injectable()
export class DashboardService {
    constructor(
        private readonly prismaService:PrismaService
    ){}

    async showTotalVehicles(){
        const vehicles = await this.prismaService.vehicle.findMany({
            select:{
                registrationNumber:true,
                make:true,
                model:true,
                manufacturingYear:true,
                fuelType:true,
                currentOdometer:true,
                nickname:true
            }
        });

        if(vehicles.length===0)
            throw new NotFoundException('No vehicles found');

        return vehicles;
    }

    async upcomingAppointments(){
        const upcoming = await this.prismaService.appointments.findMany({
            select:{
                scheduledDate:true,
                serviceType:true,
                serviceCentre:true,
                estimatedCost:true
            },
            where:{
                scheduledDate:{
                    gte: new Date()
                }
            },
            orderBy:{
                scheduledDate:'asc'
            }
        })

        if(upcoming.length===0){
            throw new NotFoundException('No upcoming appointments found')
        }

        const formattedAppointments = upcoming.map(appointment => ({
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

    async overDueAppointments(){
        const appointments = await this.prismaService.appointments.findMany({
            select:{
                scheduledDate:true,
                serviceType:true,
                serviceCentre:true,
                estimatedCost:true
            },
            where:{
                scheduledDate:{
                    lte:new Date()
                }
            },
            orderBy:{
                scheduledDate:'desc'
            }
        })

        if(appointments.length===0){
            throw new NotFoundException('No over due appointment found')
        }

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

    async getTotalEstimatedCost(){
        const appointments = await this.prismaService.appointments.findMany();

        if(appointments.length===0)
            throw new NotFoundException('No appointments found');

        const totalCost = appointments.reduce(
            (total,appointment)=>
            total+appointment.estimatedCost,0
        );

        return totalCost;
    }
}
