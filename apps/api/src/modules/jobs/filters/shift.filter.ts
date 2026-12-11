import { Injectable } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import type { JobSearchCriteria } from '@can-nguoi/shared';
import type { JobFilter } from './job-filter';

@Injectable()
export class ShiftFilter implements JobFilter {
  async toWhere({ shifts }: JobSearchCriteria): Promise<Prisma.JobWhereInput | null> {
    if (!shifts?.length) return null;
    return { shifts: { hasSome: shifts } };
  }
}
