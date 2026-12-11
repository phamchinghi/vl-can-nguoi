import { JobStatus } from '@can-nguoi/shared';
import { assertTransition, canTransition, resolveInitialStatus } from './job-state-machine';

describe('máy trạng thái tin (FSD 3.2)', () => {
  it('tin mới: đáng ngờ thì Chờ duyệt, ngược lại Đang tuyển', () => {
    expect(resolveInitialStatus(true)).toBe(JobStatus.PendingReview);
    expect(resolveInitialStatus(false)).toBe(JobStatus.Active);
  });

  it('Chờ duyệt sang Đang tuyển được; Đã xóa không đi đâu nữa', () => {
    expect(canTransition(JobStatus.PendingReview, JobStatus.Active)).toBe(true);
    expect(canTransition(JobStatus.Deleted, JobStatus.Active)).toBe(false);
  });

  it('Đã tuyển đủ không mở lại được; Hết hạn gia hạn được', () => {
    expect(canTransition(JobStatus.Filled, JobStatus.Active)).toBe(false);
    expect(canTransition(JobStatus.Expired, JobStatus.Active)).toBe(true);
  });

  it('chuyển sai thì ném lỗi JOB_INVALID_TRANSITION', () => {
    expect(() => assertTransition(JobStatus.Filled, JobStatus.Hidden)).toThrow();
  });
});
