import { formatPhoneDisplay, isValidPhone, maskPhone, normalizePhone } from './phone';

describe('normalizePhone', () => {
  it.each([
    ['+84 912 345 678', '0912345678'],
    ['84912345678', '0912345678'],
    ['0912.345.678', '0912345678'],
    ['0912345678', '0912345678'],
  ])('chuẩn hóa %s thành %s', (input, expected) => {
    expect(normalizePhone(input)).toBe(expected);
  });
});

describe('isValidPhone', () => {
  it('chấp nhận đầu số hợp lệ', () => {
    expect(isValidPhone('0912345678')).toBe(true);
  });

  it('từ chối số sai độ dài hoặc sai đầu số', () => {
    expect(isValidPhone('091234567')).toBe(false);
    expect(isValidPhone('0212345678')).toBe(false);
  });
});

describe('maskPhone', () => {
  it('che số điện thoại', () => {
    expect(maskPhone('0912345678')).toBe('09xx xxx xxx');
  });
});

describe('formatPhoneDisplay', () => {
  it('groups a 10-digit number as 4-3-3', () => {
    expect(formatPhoneDisplay('0912345678')).toBe('0912 345 678');
  });
  it('keeps an unexpected number as is', () => {
    expect(formatPhoneDisplay('123')).toBe('123');
  });
});
