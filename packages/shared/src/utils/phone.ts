import { PHONE_MASK, PHONE_PATTERN, VIETNAM_COUNTRY_CODE } from '../constants/validation';

const NON_DIGIT_OR_PLUS = /[^\d+]/g;
const LEADING_PLUS = /^\+/;

// Chuẩn hóa về dạng 0xxxxxxxxx; nhận +84, 84 ở đầu, bỏ khoảng trắng và dấu chấm.
export function normalizePhone(input: string): string {
  const cleaned = input.replace(NON_DIGIT_OR_PLUS, '').replace(LEADING_PLUS, '');
  const hasCountryCode = cleaned.startsWith(VIETNAM_COUNTRY_CODE);
  return hasCountryCode ? `0${cleaned.slice(VIETNAM_COUNTRY_CODE.length)}` : cleaned;
}

export function isValidPhone(input: string): boolean {
  return PHONE_PATTERN.test(normalizePhone(input));
}

// Che số điện thoại cho khách chưa đăng nhập: 0912345678 → 09xx xxx xxx
export function maskPhone(phone: string): string {
  const { visibleDigits, maskChar, groupSize, hiddenGroups } = PHONE_MASK;
  const visible = phone.slice(0, visibleDigits);
  const hidden = maskChar.repeat(groupSize);
  const groups = Array.from({ length: hiddenGroups }, () => hidden);
  return [`${visible}${maskChar.repeat(visibleDigits)}`, ...groups].join(' ');
}
