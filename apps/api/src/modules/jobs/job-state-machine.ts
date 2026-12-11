import { ErrorCode, JobStatus } from '@can-nguoi/shared';
import { AppError } from '../../common/errors/app-error';

const { PendingReview, Active, Filled, Expired, Hidden, Deleted } = JobStatus;

// FSD Mục 3.2: nguồn duy nhất cho việc chuyển trạng thái tin.
const TRANSITIONS: Readonly<Record<JobStatus, readonly JobStatus[]>> = {
  [PendingReview]: [Active, Hidden, Deleted],
  [Active]: [PendingReview, Filled, Expired, Hidden, Deleted],
  [Filled]: [Deleted],
  [Expired]: [Active, Deleted],
  [Hidden]: [Active, Expired, Deleted],
  [Deleted]: [],
};

export function canTransition(from: JobStatus, to: JobStatus): boolean {
  return TRANSITIONS[from].includes(to);
}

export function assertTransition(from: JobStatus, to: JobStatus): void {
  if (!canTransition(from, to)) throw new AppError(ErrorCode.JobInvalidTransition);
}

// Tin mới đăng: có từ khóa đáng ngờ thì chờ duyệt, ngược lại đăng ngay (FN-05).
export function resolveInitialStatus(isSuspicious: boolean): JobStatus {
  return isSuspicious ? PendingReview : Active;
}
