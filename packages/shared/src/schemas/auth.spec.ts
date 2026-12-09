import { FieldErrorCode } from '../constants/error-codes';
import { registerSchema, requestOtpSchema } from './auth';

const VALID_REGISTRATION = {
  registrationToken: 'token',
  role: 'employer',
  displayName: 'Quán Cà Phê Gió',
  areaId: 'area-1',
  isAgeConfirmed: true,
  isTermsAccepted: true,
};

describe('requestOtpSchema', () => {
  it('AC-02: +84 912 345 678 được chuẩn hóa thành 0912345678', () => {
    expect(requestOtpSchema.parse({ phone: '+84 912 345 678' }).phone).toBe('0912345678');
  });
});

describe('registerSchema', () => {
  it('chấp nhận dữ liệu hợp lệ', () => {
    expect(registerSchema.safeParse(VALID_REGISTRATION).success).toBe(true);
  });

  it('A7: từ chối khi chưa xác nhận 15 tuổi hoặc điều khoản', () => {
    const result = registerSchema.safeParse({
      ...VALID_REGISTRATION,
      isAgeConfirmed: false,
      isTermsAccepted: false,
    });
    const codes = result.error?.issues.map((issue) => issue.message);
    expect(codes).toEqual(
      expect.arrayContaining([FieldErrorCode.AgeNotConfirmed, FieldErrorCode.TermsNotAccepted]),
    );
  });

  it('từ chối tên chứa số điện thoại hoặc link', () => {
    for (const displayName of ['Quán 0912345678', 'xem www.abc.vn']) {
      const result = registerSchema.safeParse({ ...VALID_REGISTRATION, displayName });
      expect(result.error?.issues[0]?.message).toBe(FieldErrorCode.DisplayNameHasContact);
    }
  });

  it('không cho tự chọn vai trò admin', () => {
    expect(registerSchema.safeParse({ ...VALID_REGISTRATION, role: 'admin' }).success).toBe(false);
  });
});
