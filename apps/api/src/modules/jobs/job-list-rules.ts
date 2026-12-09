import { JobStatus } from '@can-nguoi/shared';
import type { JobListRow } from './job-list.types';

export interface ListableJob {
  status: string;
  expiresAt: Date | null;
}

// FSD FN-08: chỉ tin Đang tuyển và chưa hết hạn.
export function isListable(job: ListableJob, now: Date): boolean {
  if (job.status !== JobStatus.Active) return false;
  return job.expiresAt === null || job.expiresAt.getTime() > now.getTime();
}

// FSD FN-08: Cần gấp trước, sau đó theo thời điểm làm mới giảm dần.
export function compareForList(a: JobListRow, b: JobListRow): number {
  if (a.isUrgent !== b.isUrgent) return a.isUrgent ? -1 : 1;
  return b.refreshedAt.getTime() - a.refreshedAt.getTime();
}
