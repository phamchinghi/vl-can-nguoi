import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { JobPostingModule } from '../job-posting/job-posting.module';
import { EmployerActiveJobsService } from './employer-active-jobs.service';
import { EmployerJobCommandService } from './employer-job-command.service';
import { EmployerJobEditService } from './employer-job-edit.service';
import { EmployerJobListService } from './employer-job-list.service';
import { EmployerJobsController } from './employer-jobs.controller';
import { EmployerJobsRepository } from './employer-jobs.repository';
import { EMPLOYER_JOB_STORE } from './employer-jobs.tokens';
import { ExtensionPlanner } from './extension.planner';
import { JobLifecycleWriter } from './job-lifecycle.writer';
import { OwnedJobLoader } from './owned-job.loader';

@Module({
  imports: [AuthModule, JobPostingModule],
  controllers: [EmployerJobsController],
  exports: [EmployerActiveJobsService],
  providers: [
    EmployerJobListService,
    EmployerJobCommandService,
    EmployerActiveJobsService,
    EmployerJobEditService,
    OwnedJobLoader,
    JobLifecycleWriter,
    ExtensionPlanner,
    { provide: EMPLOYER_JOB_STORE, useClass: EmployerJobsRepository },
  ],
})
export class EmployerJobsModule {}
