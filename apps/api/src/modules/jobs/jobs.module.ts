import { Module } from '@nestjs/common';
import { AreaFilter } from './filters/area.filter';
import { CategoryFilter } from './filters/category.filter';
import { JobFilterChain } from './filters/job-filter-chain';
import { JOB_FILTERS, type JobFilter } from './filters/job-filter';
import { KeywordFilter } from './filters/keyword.filter';
import { PayFilter } from './filters/pay.filter';
import { ShiftFilter } from './filters/shift.filter';
import { UrgentFilter } from './filters/urgent.filter';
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
    JobFilterChain,
    CategoryFilter,
    AreaFilter,
    ShiftFilter,
    PayFilter,
    UrgentFilter,
    KeywordFilter,
    {
      provide: JOB_FILTERS,
      useFactory: (...filters: JobFilter[]) => filters,
      inject: [CategoryFilter, AreaFilter, ShiftFilter, PayFilter, UrgentFilter, KeywordFilter],
    },
    { provide: JOB_DETAIL_SOURCE, useClass: JobDetailRepository },
  ],
  exports: [JOB_DETAIL_SOURCE],
})
export class JobsModule {}
