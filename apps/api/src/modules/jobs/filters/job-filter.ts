import type { Prisma } from '@prisma/client';
import type { JobSearchCriteria } from '@can-nguoi/shared';

// Mỗi điều kiện tìm kiếm là một bộ lọc riêng; thêm điều kiện mới là thêm class, không sửa chỗ cũ (OCP).
// Trả null khi điều kiện không được dùng.
export interface JobFilter {
  toWhere(criteria: JobSearchCriteria): Promise<Prisma.JobWhereInput | null>;
}

export const JOB_FILTERS = Symbol('JOB_FILTERS');
