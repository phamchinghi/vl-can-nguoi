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

const PHONE_DISPLAY_PATTERN = /^(\d{4})(\d{3})(\d{3})$/;

// 0912345678 thành "0912 345 678"; số lạ giữ nguyên.
export function formatPhoneDisplay(phone: string): string {
  return phone.replace(PHONE_DISPLAY_PATTERN, '$1 $2 $3');
}
