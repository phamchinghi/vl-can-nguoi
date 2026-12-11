import { ErrorCode, JOB_LIMITS, JobAction, JobStatus, addDays } from '@can-nguoi/shared';
import { listAvailableActions } from './job-actions.policy';
import { planExtension, type ExtensionRequest } from './extension.policy';

const NOW = new Date('2026-12-09T03:00:00.000Z');
const WEEK = 7;
const TEN_DAYS = 10;
const OVER_WINDOW = JOB_LIMITS.reopenExpiredWithinDays + 1;

function catchError(request: ExtensionRequest): unknown {
  try {
    planExtension(request);
  } catch (error) {
    return error;
  }
  return undefined;
}

describe('Thao tác theo trạng thái (FN-06)', () => {
  it('Đang tuyển có đủ năm thao tác', () => {
    const actions = listAvailableActions({ status: JobStatus.Active, expiresAt: NOW }, NOW);
    expect(actions).toEqual([
      JobAction.Edit,
      JobAction.Fill,
      JobAction.Extend,
      JobAction.Repost,
      JobAction.Delete,
    ]);
  });

  it('Bị ẩn chỉ xem lý do và xóa', () => {
    const actions = listAvailableActions({ status: JobStatus.Hidden, expiresAt: null }, NOW);
    expect(actions).toEqual([JobAction.ViewReason, JobAction.Delete]);
  });

  it('A2: hết hạn quá 30 ngày thì không còn Gia hạn', () => {
    const expiresAt = addDays(NOW, -OVER_WINDOW);
    const actions = listAvailableActions({ status: JobStatus.Expired, expiresAt }, NOW);
    expect(actions).toEqual([JobAction.Repost, JobAction.Delete]);
  });
});

describe('Tính hạn gia hạn (FN-06)', () => {
  const base = {
    status: JobStatus.Expired,
    isUrgent: false,
    firstActiveAt: addDays(NOW, -TEN_DAYS * 2),
    now: NOW,
  };

  it('AC-02: hết hạn 10 ngày, thêm 7 ngày thì hạn mới = hôm nay + 7', () => {
    const expiresAt = addDays(NOW, -TEN_DAYS);
    expect(planExtension({ ...base, expiresAt, days: WEEK })).toEqual(addDays(NOW, WEEK));
  });

  it('tin còn hạn thì cộng thêm vào hạn cũ', () => {
    const expiresAt = addDays(NOW, 2);
    const result = planExtension({ ...base, status: JobStatus.Active, expiresAt, days: WEEK });
    expect(result).toEqual(addDays(expiresAt, WEEK));
  });

  it('quá 60 ngày kể từ lần đăng đầu thì chặn', () => {
    const firstActiveAt = addDays(NOW, -JOB_LIMITS.maxTotalLifetimeDays);
    const error = catchError({ ...base, expiresAt: addDays(NOW, 1), firstActiveAt, days: WEEK });
    expect(error).toMatchObject({ code: ErrorCode.JobLifetimeExceeded });
  });

  it('tin Cần gấp chỉ được gia hạn 1–3 ngày', () => {
    const error = catchError({ ...base, isUrgent: true, expiresAt: NOW, days: WEEK });
    expect(error).toMatchObject({ code: ErrorCode.ValidationFailed });
  });
});
