import { Injectable } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import type { JobSearchCriteria } from '@can-nguoi/shared';
import type { JobFilter } from './job-filter';

// FSD FN-09: cùng hình thức lương và (Lương đến nếu có, không thì Lương từ) ≥ lương tối thiểu.
@Injectable()
export class PayFilter implements JobFilter {
  async toWhere({ payType, minPay }: JobSearchCriteria): Promise<Prisma.JobWhereInput | null> {
    if (!payType) return null;
    if (minPay === undefined) return { payType };
    return {
      payType,
      OR: [{ payTo: { gte: minPay } }, { payTo: null, payFrom: { gte: minPay } }],
    };
  }
}
