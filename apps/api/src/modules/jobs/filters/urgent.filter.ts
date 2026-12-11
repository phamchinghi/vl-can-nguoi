import { Injectable } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import type { JobSearchCriteria } from '@can-nguoi/shared';
import type { JobFilter } from './job-filter';

@Injectable()
export class UrgentFilter implements JobFilter {
  async toWhere({ urgentOnly }: JobSearchCriteria): Promise<Prisma.JobWhereInput | null> {
    if (!urgentOnly) return null;
    return { isUrgent: true };
  }
}
