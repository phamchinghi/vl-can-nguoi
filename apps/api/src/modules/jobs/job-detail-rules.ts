import { JobStatus } from '@can-nguoi/shared';
import { isListable, type ListableJob } from './job-list-rules';

// FSD FN-10 A1: tin đã tuyển đủ hoặc hết hạn vẫn xem được, nhưng đã ngừng tuyển.
const VIEWABLE_STATUSES: readonly string[] = [
  JobStatus.Active,
  JobStatus.Filled,
  JobStatus.Expired,
];

// FSD FN-10 A2: Chờ duyệt, Bị ẩn, Đã xóa coi như không tồn tại với người xem công khai.
export function isPubliclyViewable(status: string): boolean {
  return VIEWABLE_STATUSES.includes(status);
}

export function isRecruiting(job: ListableJob, now: Date): boolean {
  return isListable(job, now);
}
