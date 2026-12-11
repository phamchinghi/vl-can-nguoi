import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { CatalogModule } from '../catalog/catalog.module';
import { EmployerJobsModule } from '../employer-jobs/employer-jobs.module';
import { RedisRoleChangeLog } from './adapters/redis-role-change-log';
import { CatalogChecker } from './catalog-checker';
import { RoleChangeLog } from './ports/role-change-log';
import { ProfileController } from './profile.controller';
import { ProfileRepository } from './profile.repository';
import { ProfileService } from './profile.service';
import { PROFILE_STORE } from './profile.tokens';
import { RoleChangeLimiter } from './role-change.limiter';
import { RoleChangeService } from './role-change.service';

@Module({
  imports: [AuthModule, CatalogModule, EmployerJobsModule],
  controllers: [ProfileController],
  providers: [
    ProfileService,
    RoleChangeService,
    RoleChangeLimiter,
    CatalogChecker,
    { provide: PROFILE_STORE, useClass: ProfileRepository },
    { provide: RoleChangeLog, useClass: RedisRoleChangeLog },
  ],
})
export class ProfileModule {}
