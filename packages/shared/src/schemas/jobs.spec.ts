import { FieldErrorCode, JobShift, PayType } from '../index';
import { jobListQuerySchema } from './jobs';

describe('jobListQuerySchema (FN-09)', () => {
  it('đọc các điều kiện từ địa chỉ trang', () => {
    const parsed = jobListQuerySchema.parse({
      q: ' phu quan ',
      categoryIds: 'a,b',
      shifts: 'evening',
      payType: 'daily',
      minPay: '200000',
      urgentOnly: 'true',
    });
    expect(parsed).toMatchObject({
      page: 1,
      q: 'phu quan',
      categoryIds: ['a', 'b'],
      shifts: [JobShift.Evening],
      payType: PayType.Daily,
      minPay: 200_000,
      urgentOnly: true,
    });
  });

  it('A2: từ khóa dưới 2 ký tự bị bỏ qua', () => {
    expect(jobListQuerySchema.parse({ q: 'a' }).q).toBeUndefined();
  });

  it('cắt từ khóa dài hơn 50 ký tự', () => {
    expect(jobListQuerySchema.parse({ q: 'x'.repeat(80) }).q).toHaveLength(50);
  });

  it('lương tối thiểu bắt buộc kèm hình thức lương', () => {
    const result = jobListQuerySchema.safeParse({ minPay: '100' });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe(FieldErrorCode.SearchPayTypeRequired);
  });

  it('từ chối ca làm lạ', () => {
    expect(jobListQuerySchema.safeParse({ shifts: 'midnight' }).success).toBe(false);
  });
});
