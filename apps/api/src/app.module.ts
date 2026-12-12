import { Module } from '@nestjs/common';
import { ClockModule } from './common/clock/clock';
import { ConfigModule } from './config/config.module';
import { HealthModule } from './health/health.module';
import { LoggingModule } from './logging/logging.module';
import { AuthModule } from './modules/auth/auth.module';
import { CatalogModule } from './modules/catalog/catalog.module';
import { ContactsModule } from './modules/contacts/contacts.module';
import { EmployerJobsModule } from './modules/employer-jobs/employer-jobs.module';
import { JobExpiryModule } from './modules/job-expiry/job-expiry.module';
import { JobPostingModule } from './modules/job-posting/job-posting.module';
import { JobsModule } from './modules/jobs/jobs.module';
import { ProfileModule } from './modules/profile/profile.module';
import { ModerationModule } from './modules/moderation/moderation.module';
import { ReportsModule } from './modules/reports/reports.module';
import { SavedJobsModule } from './modules/saved-jobs/saved-jobs.module';
import { SharingModule } from './modules/sharing/sharing.module';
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
    JobPostingModule,
    EmployerJobsModule,
    JobExpiryModule,
    ContactsModule,
    ProfileModule,
    ReportsModule,
    ModerationModule,
    SavedJobsModule,
    SharingModule,
    AuthModule,
  ],
})
export class AppModule {}
