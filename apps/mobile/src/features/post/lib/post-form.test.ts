import { FieldErrorCode, JobShift, PayType, type JobTemplateOption } from '@can-nguoi/shared';
import {
  applyTemplate,
  buildDefaultValues,
  setUrgent,
  toCreateJobInput,
  type PostFormValues,
} from './post-form-values';
import { validatePostForm } from './validate-post-form';

const NOW = new Date('2026-12-09T03:00:00.000Z');
const TEMPLATE: JobTemplateOption = {
  id: 'tpl-1',
  categoryId: 'cat-1',
  name: 'Phục vụ quán',
  hint: 'Bưng bê',
  icon: '☕',
  title: 'Cần phục vụ quán',
  description: 'Bưng bê, dọn bàn.',
  shifts: [JobShift.Morning],
  payType: PayType.Daily,
};

function filledValues(overrides: Partial<PostFormValues> = {}): PostFormValues {
  const base = buildDefaultValues({ phone: '0912345678', areaId: 'area-1', isConsentGiven: true });
  return { ...applyTemplate(base, TEMPLATE), payFrom: '200.000', ...overrides };
}

describe('biểu mẫu đăng tin (FN-05)', () => {
  it('AC-01: chọn mẫu rồi chỉ nhập lương là hợp lệ', () => {
    const { input, errors } = validatePostForm(filledValues(), NOW);
    expect(errors).toEqual({});
    expect(input?.payFrom).toBe(200_000);
  });

  it('chuyển ô lương dạng chữ có dấu chấm thành số', () => {
    expect(toCreateJobInput(filledValues({ payFrom: '1.500.000' }), NOW).payFrom).toBe(1_500_000);
  });

  it('AC-04: Lương đến nhỏ hơn Lương từ báo lỗi ở ô Đến', () => {
    const { errors } = validatePostForm(filledValues({ payTo: '150000' }), NOW);
    expect(errors.payTo).toBe(FieldErrorCode.JobPayToBelowFrom);
  });

  it('AC-03: bật Cần gấp thì thời hạn về mặc định 3 ngày', () => {
    expect(setUrgent(filledValues(), true).durationDays).toBe(3);
  });

  it('A4: bỏ số điện thoại và không có kênh nào thì báo thiếu liên hệ', () => {
    const { errors } = validatePostForm(filledValues({ phone: '' }), NOW);
    expect(errors.phone).toBe(FieldErrorCode.JobContactRequired);
  });

  it('A7: tiêu đề có số điện thoại bị báo lỗi', () => {
    const { errors } = validatePostForm(filledValues({ title: 'Tuyển gấp gọi 0909 111 222' }), NOW);
    expect(errors.title).toBe(FieldErrorCode.JobTextHasContact);
  });

  it('chưa nhập lương thì báo lỗi ở ô Lương từ', () => {
    const { errors } = validatePostForm(filledValues({ payFrom: '' }), NOW);
    expect(errors.payFrom).toBe(FieldErrorCode.JobPayOutOfRange);
  });

  it('ngày bắt đầu "Ngày mai" cộng một ngày theo lịch Việt Nam', () => {
    expect(toCreateJobInput(filledValues({ startOffset: 1 }), NOW).startDate).toBe('2026-12-10');
  });
});
