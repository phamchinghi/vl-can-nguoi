import { Injectable } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import type { JobSearchCriteria } from '@can-nguoi/shared';
import type { JobFilter } from './job-filter';

@Injectable()
export class AreaFilter implements JobFilter {
  async toWhere({ areaIds }: JobSearchCriteria): Promise<Prisma.JobWhereInput | null> {
    if (!areaIds?.length) return null;
    return { areaId: { in: areaIds } };
  }
}
