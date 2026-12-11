import { Injectable } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import type { JobSearchCriteria } from '@can-nguoi/shared';
import type { JobFilter } from './job-filter';

// Trong cùng nhóm là HOẶC (FSD FN-09).
@Injectable()
export class CategoryFilter implements JobFilter {
  async toWhere({ categoryIds }: JobSearchCriteria): Promise<Prisma.JobWhereInput | null> {
    if (!categoryIds?.length) return null;
    return { categoryId: { in: categoryIds } };
  }
}
