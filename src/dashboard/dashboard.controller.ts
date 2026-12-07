import { Controller, Get, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles/roles.guard';
import { Roles } from '../auth/roles/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('dashboard')
@UseGuards(JwtAuthGuard,RolesGuard)
export class DashboardController {
    constructor(
        private readonly dashboardService:DashboardService
    ){}

    @Get()
    @Roles(UserRole.ADMIN)
    async getAllvehicles(){
        const vehicles = await this.dashboardService.showTotalVehicles();

        return{
            success:true,
            message:'Vehicles fetched successfully!',
            count:vehicles.length,
            data:vehicles
        }
    }

    @Get('upcoming')
    async upcomingAppointments(){
        const upcoming = await this.dashboardService.upcomingAppointments();

        return{
            success:true,
            message:'Upcoming appointments fetched successfully',
            count:upcoming.length,
            data:upcoming
        }
    }

    @Get('due')
    async dueAppointments(){
        const appointments = await this.dashboardService.overDueAppointments();
        
        return {
            success:true,
            message:'Due appointments fetched successfully',
            count:appointments.length,
            data:appointments
        }
    }

    @Get('cost')
    async getTotalEstimatedCost(){
        const cost = await this.dashboardService.getTotalEstimatedCost();

        return {
            success:true,
            message:'Total cost calculated',
            data:cost
        }
    }
}
