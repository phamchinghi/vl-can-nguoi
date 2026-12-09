import { Module } from '@nestjs/common';
import { JobDetailRepository } from './job-detail.repository';
import { JobDetailService } from './job-detail.service';
import { JOB_DETAIL_SOURCE } from './job-detail.tokens';
import { JobListRepository } from './job-list.repository';
import { JobsController } from './jobs.controller';
import { JobsService } from './jobs.service';

@Module({
  controllers: [JobsController],
  providers: [
    JobsService,
    JobDetailService,
    JobListRepository,
    { provide: JOB_DETAIL_SOURCE, useClass: JobDetailRepository },
  ],
})
export class JobsModule {}
