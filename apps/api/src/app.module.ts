import { Module } from '@nestjs/common';
import { ClockModule } from './common/clock/clock';
import { ConfigModule } from './config/config.module';
import { HealthModule } from './health/health.module';
import { LoggingModule } from './logging/logging.module';
import { AuthModule } from './modules/auth/auth.module';
import { CatalogModule } from './modules/catalog/catalog.module';
import { JobsModule } from './modules/jobs/jobs.module';
import { PrismaModule } from './prisma/prisma.client';
import { RedisModule } from './redis/redis.module';

@Module({
  imports: [
    ConfigModule,
    ClockModule,
    LoggingModule,
    PrismaModule,
    RedisModule,
    HealthModule,
    CatalogModule,
    JobsModule,
    AuthModule,
  ],
})
export class AppModule {}
