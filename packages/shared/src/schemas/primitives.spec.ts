import { phoneSchema, selectableRoleSchema } from './primitives';

describe('phoneSchema', () => {
  it('chuẩn hóa số hợp lệ', () => {
    expect(phoneSchema.parse('+84 912 345 678')).toBe('0912345678');
  });

  it('từ chối số không hợp lệ', () => {
    expect(phoneSchema.safeParse('123').success).toBe(false);
  });
});

describe('selectableRoleSchema', () => {
  it('không cho tự chọn vai trò admin', () => {
    expect(selectableRoleSchema.safeParse('admin').success).toBe(false);
  });
});
