import { Inject, Injectable } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import type { JobSearchCriteria } from '@can-nguoi/shared';
import { JOB_FILTERS, type JobFilter } from './job-filter';

// Giữa các nhóm điều kiện là VÀ (FSD FN-09).
@Injectable()
export class JobFilterChain {
  constructor(@Inject(JOB_FILTERS) private readonly filters: JobFilter[]) {}

  async buildWhere(criteria: JobSearchCriteria): Promise<Prisma.JobWhereInput[]> {
    const parts = await Promise.all(this.filters.map((filter) => filter.toWhere(criteria)));
    return parts.filter((part): part is Prisma.JobWhereInput => part !== null);
  }
}
