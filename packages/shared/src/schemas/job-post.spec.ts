import { FieldErrorCode } from '../constants/error-codes';
import { FIELD_LIMITS } from '../constants/validation';
import { JobShift, PayType } from '../constants/enums';
import { JOB_DURATION_DAYS } from '../constants/limits';
import { createJobSchema, type CreateJobFormValues } from './job-post';

const VALID: CreateJobFormValues = {
  categoryId: 'cat-1',
  areaId: 'area-1',
  title: 'Cần phụ quán buổi sáng',
  shifts: [JobShift.Morning],
  startDate: '2026-12-10',
  payType: PayType.Daily,
  payFrom: 200_000,
  slots: 1,
  isUrgent: false,
  durationDays: JOB_DURATION_DAYS.normalDefault,
  isConsentGiven: true,
  phone: '0912345678',
};

function firstCode(input: Partial<CreateJobFormValues>): string | undefined {
  const result = createJobSchema.safeParse({ ...VALID, ...input });
  return result.success ? undefined : result.error.issues[0]?.message;
}

describe('createJobSchema', () => {
  it('nhận dữ liệu hợp lệ tối thiểu', () => {
    expect(createJobSchema.safeParse(VALID).success).toBe(true);
  });

  it('AC-04: Lương đến nhỏ hơn Lương từ bị báo lỗi', () => {
    expect(firstCode({ payFrom: 300_000, payTo: 250_000 })).toBe(FieldErrorCode.JobPayToBelowFrom);
  });

  it('QT-05: làm tròn lương tới 1.000', () => {
    const result = createJobSchema.parse({ ...VALID, payFrom: 200_400 });
    expect(result.payFrom).toBe(200_000);
  });

  it('lương ngoài khoảng cho phép bị từ chối', () => {
    expect(firstCode({ payFrom: FIELD_LIMITS.payAmount.min - 1 })).toBe(
      FieldErrorCode.JobPayOutOfRange,
    );
  });

  it('AC-03: Cần gấp chỉ nhận thời hạn 1–3 ngày', () => {
    expect(firstCode({ isUrgent: true, durationDays: 7 })).toBe(
      FieldErrorCode.JobDurationNotAllowed,
    );
    expect(firstCode({ isUrgent: true, durationDays: 2 })).toBeUndefined();
  });

  it('A4: không có kênh liên hệ nào', () => {
    expect(firstCode({ phone: '' })).toBe(FieldErrorCode.JobContactRequired);
  });

  it('chỉ có Zalo cũng đủ liên hệ', () => {
    expect(firstCode({ phone: undefined, zaloPhone: '+84912345678' })).toBeUndefined();
  });

  it('Facebook phải đúng tên miền cho phép', () => {
    expect(firstCode({ facebookUrl: 'https://evil.com/x' })).toBe(
      FieldErrorCode.JobFacebookInvalid,
    );
    expect(firstCode({ facebookUrl: 'https://m.me/quan' })).toBeUndefined();
  });

  it('A7: tiêu đề có số điện thoại bị từ chối', () => {
    expect(firstCode({ title: 'Tuyển gấp, gọi 0909 111 222' })).toBe(
      FieldErrorCode.JobTextHasContact,
    );
  });

  it('A8: mô tả tuyển người dưới 15 tuổi bị chặn', () => {
    expect(firstCode({ description: 'Cần bé 13 tuổi phụ việc' })).toBe(
      FieldErrorCode.JobTextUnderage,
    );
  });

  it('bắt buộc đồng ý hiển thị liên hệ (QT-09)', () => {
    expect(firstCode({ isConsentGiven: false as unknown as true })).toBe(
      FieldErrorCode.JobConsentRequired,
    );
  });

  it('ca làm phải có ít nhất một', () => {
    expect(firstCode({ shifts: [] })).toBe(FieldErrorCode.JobShiftsRequired);
  });
});
