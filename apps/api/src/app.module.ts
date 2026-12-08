import { Module } from '@nestjs/common';
import { ClockModule } from './common/clock/clock';
import { ConfigModule } from './config/config.module';
import { HealthModule } from './health/health.module';
import { LoggingModule } from './logging/logging.module';
import { PrismaModule } from './prisma/prisma.client';

@Module({
  imports: [ConfigModule, ClockModule, LoggingModule, PrismaModule, HealthModule],
})
export class AppModule {}
