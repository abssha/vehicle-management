import { Module } from '@nestjs/common';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { AuthModule } from '../auth/auth.module';
import { PrismaModule } from '../prisma/prisma.module';
import { RolesGuard } from '../auth/roles/roles.guard';

@Module({
  imports:[AuthModule, PrismaModule],
  controllers: [DashboardController],
  providers: [DashboardService, RolesGuard]
})
export class DashboardModule {}
